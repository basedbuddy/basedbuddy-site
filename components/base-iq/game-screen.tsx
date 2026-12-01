'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { ApiError, api } from '@/lib/base-iq/client'
import {
  DAILY_LENGTH,
  REVEAL_MS,
  START_LIVES,
  formatScore,
  type Mode,
  type TierName,
} from '@/lib/base-iq/rules'
import type {
  AnswerPayload,
  FinalResult,
  FinishedPayload,
  QuestionPayload,
} from '@/lib/base-iq/types'
import { cn } from '@/lib/utils'
import { EndScreen } from './end-screen'
import { TierProgress } from './tier-progress'

type Phase = 'loading' | 'question' | 'submitting' | 'reveal' | 'final' | 'error'

const isFinished = (
  payload: QuestionPayload | FinishedPayload,
): payload is FinishedPayload => 'finished' in payload && payload.finished

export function GameScreen({
  mode,
  roundId,
  initial,
  starting,
  onFinished,
  onPlayAgain,
  onExit,
}: {
  mode: Mode
  roundId: string
  initial: QuestionPayload | FinishedPayload | null
  starting: boolean
  onFinished: () => void
  onPlayAgain: () => void
  onExit: () => void
}) {
  const [phase, setPhase] = useState<Phase>('loading')
  const [question, setQuestion] = useState<QuestionPayload | null>(null)
  const [picked, setPicked] = useState<number | null>(null)
  const [result, setResult] = useState<AnswerPayload | null>(null)
  const [final, setFinal] = useState<FinalResult | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [banner, setBanner] = useState<TierName | null>(null)
  const [secondsShown, setSecondsShown] = useState(0)
  const [danger, setDanger] = useState(false)

  const lastTier = useRef<TierName | null>(null)
  const timers = useRef<number[]>([])
  const barRef = useRef<HTMLDivElement>(null)
  const phaseRef = useRef<Phase>('loading')
  const booted = useRef(false)
  const deadline = useRef(0)

  const setPhaseBoth = (next: Phase) => {
    phaseRef.current = next
    setPhase(next)
  }

  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms))
  }

  const finish = useCallback(
    (result: FinalResult) => {
      setFinal(result)
      setPhaseBoth('final')
      onFinished()
    },
    [onFinished],
  )

  const show = useCallback(
    (payload: QuestionPayload | FinishedPayload) => {
      if (isFinished(payload)) {
        finish(payload.final)
        return
      }
      if (lastTier.current && lastTier.current !== payload.tier) {
        setBanner(payload.tier)
        later(() => setBanner(null), 1600)
      }
      lastTier.current = payload.tier
      deadline.current = performance.now() + payload.secondsLeft * 1000
      setQuestion(payload)
      setPicked(null)
      setResult(null)
      setError(null)
      setSecondsShown(Math.ceil(payload.secondsLeft))
      setDanger(payload.secondsLeft <= 3)
      setPhaseBoth('question')
    },
    [finish],
  )

  const loadNext = useCallback(async () => {
    setPhaseBoth('loading')
    try {
      show(await api<QuestionPayload | FinishedPayload>('/api/base-iq/next', { roundId }))
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not load the next question')
      setPhaseBoth('error')
    }
  }, [roundId, show])

  const submit = useCallback(
    async (choice: number | null) => {
      if (phaseRef.current !== 'question') return
      setPhaseBoth('submitting')
      setPicked(choice)
      try {
        const answer = await api<AnswerPayload>('/api/base-iq/answer', { roundId, choice })
        setResult(answer)
        setQuestion((current) =>
          current ? { ...current, lives: answer.lives, score: answer.score } : current,
        )
        setPhaseBoth('reveal')
        later(() => {
          if (answer.finished && answer.final) finish(answer.final)
          else void loadNext()
        }, REVEAL_MS)
      } catch (err) {
        if (err instanceof ApiError && err.status === 409) {
          void loadNext()
          return
        }
        setError(err instanceof Error ? err.message : 'Could not send your answer')
        setPhaseBoth('error')
      }
    },
    [roundId, finish, loadNext],
  )

  // Boot once: use the question from /start, or resume the round via /next.
  useEffect(() => {
    if (booted.current) return
    booted.current = true
    if (initial) show(initial)
    else void loadNext()
  }, [initial, show, loadNext])

  useEffect(() => {
    const pending = timers.current
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      pending.forEach((id) => window.clearTimeout(id))
      document.body.style.overflow = previousOverflow
    }
  }, [])

  // Visual clock only. The server decides what counts as a timeout.
  useEffect(() => {
    if (phase !== 'question' || !question) return
    const totalMs = question.seconds * 1000
    let frame = 0
    const tick = () => {
      const remaining = Math.max(0, deadline.current - performance.now())
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${remaining / totalMs})`
      }
      setSecondsShown(Math.ceil(remaining / 1000))
      setDanger(remaining <= 3000)
      if (remaining <= 0) {
        void submit(null)
        return
      }
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [phase, question, submit])

  useEffect(() => {
    if (phase !== 'question') return
    const onKey = (event: KeyboardEvent) => {
      const n = Number(event.key)
      if (n >= 1 && n <= 4) void submit(n - 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [phase, submit])

  const lives = question?.lives ?? START_LIVES
  const score = result?.score ?? question?.score ?? 0
  const revealing = phase === 'reveal' && result

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={mode === 'daily' ? 'Base IQ Daily Challenge' : 'Base IQ'}
      className="fixed inset-0 z-[100] overflow-y-auto bg-ink"
    >
      <div className="mx-auto flex min-h-full w-full max-w-3xl flex-col px-5 py-6 md:px-8 md:py-10">
        <div className="flex items-center justify-between gap-4">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-fg">
            Base IQ{mode === 'daily' && <span className="text-brand"> Daily</span>}
          </p>
          {phase !== 'final' && (
            <button
              type="button"
              onClick={onExit}
              className="font-mono text-[11px] uppercase tracking-[0.14em] text-dim transition-colors hover:text-fg"
            >
              Leave
            </button>
          )}
        </div>

        {phase === 'final' && final ? (
          <div className="flex flex-1 items-center py-8">
            <EndScreen
              mode={mode}
              roundId={roundId}
              final={final}
              starting={starting}
              onPlayAgain={onPlayAgain}
              onExit={onExit}
            />
          </div>
        ) : (
          <div className="flex flex-1 flex-col justify-center gap-8 py-8">
            <div className="flex items-center justify-between gap-4">
              {mode === 'daily' ? (
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-fg">
                  Question {(question?.index ?? 0) + 1} of {DAILY_LENGTH}
                </p>
              ) : (
                <div className="flex items-center gap-1.5" aria-label={`${lives} lives left`}>
                  {Array.from({ length: START_LIVES }, (_, i) => (
                    <span
                      key={i}
                      aria-hidden="true"
                      className={cn(
                        'text-xl transition-[opacity,filter] duration-500',
                        i >= lives && 'opacity-20 grayscale',
                      )}
                    >
                      🟦
                    </span>
                  ))}
                </div>
              )}
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-dim">
                Score <span className="tabular-nums text-fg">{formatScore(score)}</span>
              </p>
            </div>

            {question && (
              <TierProgress mode={mode} index={question.index} tier={question.tier} />
            )}

            <div className="relative border border-line bg-panel">
              <div className="h-1 w-full overflow-hidden bg-line">
                <div
                  ref={barRef}
                  className={cn(
                    'h-full w-full origin-left transition-colors',
                    danger ? 'bg-red-500' : 'bg-brand',
                  )}
                  style={{
                    transform: `scaleX(${
                      question && phase === 'question'
                        ? question.secondsLeft / question.seconds
                        : 0
                    })`,
                  }}
                />
              </div>

              {banner && (
                <div
                  role="status"
                  className="absolute inset-x-0 top-1 z-10 flex animate-fade-in justify-center"
                >
                  <span className="bg-brand px-4 py-2 font-mono text-xs uppercase tracking-[0.18em] text-white">
                    {`Welcome to ${banner} 🟦`}
                  </span>
                </div>
              )}

              <div className="p-6 md:p-10">
                {(phase === 'loading' || !question) && phase !== 'error' && (
                  <div aria-live="polite" className="flex flex-col gap-4">
                    <span className="sr-only">Loading question</span>
                    <div className="h-8 w-3/4 animate-pulse bg-line" />
                    <div className="h-8 w-1/2 animate-pulse bg-line" />
                  </div>
                )}

                {phase === 'error' && (
                  <div role="alert" className="flex flex-col items-start gap-4">
                    <p className="text-lg text-fg">{error ?? 'Something went wrong.'}</p>
                    <button
                      type="button"
                      onClick={() => void loadNext()}
                      className="border border-line px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] text-fg transition-colors hover:border-brand hover:text-brand"
                    >
                      Try again
                    </button>
                  </div>
                )}

                {question && phase !== 'loading' && phase !== 'error' && (
                  <>
                    <div className="flex items-start justify-between gap-6">
                      <h2 className="text-2xl font-bold leading-snug tracking-[-0.02em] text-fg text-balance md:text-3xl">
                        {question.question}
                      </h2>
                      <span
                        aria-hidden="true"
                        className={cn(
                          'shrink-0 font-mono text-lg tabular-nums',
                          danger && phase === 'question' ? 'text-red-500' : 'text-dim',
                        )}
                      >
                        {phase === 'question' ? secondsShown : ''}
                      </span>
                    </div>

                    <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                      {question.options.map((option, i) => {
                        const isCorrect = revealing && option === result.correctAnswer
                        const isWrongPick = revealing && picked === i && !result.correct
                        return (
                          <li key={`${question.index}-${i}`}>
                            <button
                              type="button"
                              onClick={() => void submit(i)}
                              disabled={phase !== 'question'}
                              className={cn(
                                'flex min-h-16 w-full items-center gap-4 border px-4 py-4 text-left text-base font-bold text-fg transition-colors md:text-lg',
                                phase === 'question' &&
                                  'border-line bg-ink hover:border-brand hover:bg-brand/10',
                                phase === 'submitting' &&
                                  (picked === i ? 'border-brand bg-brand/10' : 'border-line bg-ink opacity-60'),
                                phase === 'reveal' && !isCorrect && !isWrongPick &&
                                  'border-line bg-ink opacity-50',
                                isCorrect && 'border-green-500 bg-green-500/15',
                                isWrongPick && 'border-red-500 bg-red-500/15',
                              )}
                            >
                              <span className="font-mono text-xs text-dim">{i + 1}</span>
                              <span>{option}</span>
                            </button>
                          </li>
                        )
                      })}
                    </ul>

                    <div aria-live="polite" className="mt-6 min-h-12">
                      {revealing && (
                        <p className="animate-fade-in text-base leading-relaxed text-dim">
                          <span
                            className={cn(
                              'mr-2 font-mono text-xs uppercase tracking-[0.14em]',
                              result.correct ? 'text-green-500' : 'text-red-500',
                            )}
                          >
                            {result.correct
                              ? `Based. +${result.pointsEarned}`
                              : picked === null
                                ? "Time's up"
                                : 'Not quite'}
                          </span>
                          {result.explanation}
                        </p>
                      )}
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
