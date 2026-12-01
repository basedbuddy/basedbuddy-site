'use client'

import { useCallback, useState } from 'react'
import useSWR from 'swr'
import { ApiError, api, fetcher, signInWithX, signOut } from '@/lib/base-iq/client'
import type { Mode } from '@/lib/base-iq/rules'
import type {
  FinishedPayload,
  LeaderboardPayload,
  MePayload,
  QuestionPayload,
} from '@/lib/base-iq/types'
import { GameScreen } from './game-screen'
import { Leaderboard } from './leaderboard'
import { ModePicker } from './mode-picker'
import { PlayerBar } from './player-bar'

type ActiveGame = {
  mode: Mode
  roundId: string
  initial: QuestionPayload | FinishedPayload | null
}

export function BaseIqApp({ signinFailed }: { signinFailed: boolean }) {
  const me = useSWR<MePayload>('/api/base-iq/me', fetcher)
  const board = useSWR<LeaderboardPayload>('/api/base-iq/leaderboard', fetcher)
  const { mutate: refreshMe } = me
  const { mutate: refreshBoard } = board

  const [game, setGame] = useState<ActiveGame | null>(null)
  const [starting, setStarting] = useState<Mode | null>(null)
  const [signingIn, setSigningIn] = useState(false)
  const [notice, setNotice] = useState<string | null>(
    signinFailed ? 'Sign in with X did not finish. Give it another go.' : null,
  )
  const [resumeChecked, setResumeChecked] = useState(false)

  // After a refresh mid round, jump straight back into it.
  if (!resumeChecked && me.data) {
    setResumeChecked(true)
    if (me.data.activeRound) {
      setGame({
        mode: me.data.activeRound.mode,
        roundId: me.data.activeRound.id,
        initial: null,
      })
    }
  }

  const signIn = async () => {
    setSigningIn(true)
    setNotice(null)
    try {
      await signInWithX()
    } catch {
      setSigningIn(false)
      setNotice('Could not open X sign in. Try again.')
    }
  }

  const handleSignOut = async () => {
    await signOut()
    await Promise.all([refreshMe(), refreshBoard()])
  }

  const start = async (mode: Mode) => {
    if (!me.data?.signedIn) {
      setNotice('Sign in with X to play. Your scores go on the leaderboard 🟦')
      void signIn()
      return
    }
    setStarting(mode)
    setNotice(null)
    try {
      const payload = await api<QuestionPayload | FinishedPayload>('/api/base-iq/start', {
        mode,
      })
      setGame({ mode, roundId: payload.roundId, initial: payload })
    } catch (err) {
      if (err instanceof ApiError && err.status === 409) {
        setGame(null)
        setNotice("You already played today's Daily. Come back tomorrow 🟦")
        void refreshMe()
      } else if (err instanceof ApiError && err.status === 401) {
        setGame(null)
        setNotice('Your session expired. Sign in with X again.')
        void refreshMe()
      } else {
        setNotice(err instanceof Error ? err.message : 'Could not start the round.')
      }
    } finally {
      setStarting(null)
    }
  }

  const onFinished = useCallback(() => {
    void refreshBoard()
    void refreshMe()
  }, [refreshBoard, refreshMe])

  const onExit = useCallback(() => {
    setGame(null)
    void refreshBoard()
    void refreshMe()
  }, [refreshBoard, refreshMe])

  return (
    <>
      <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
        <PlayerBar
          me={me.data}
          loading={me.isLoading}
          signingIn={signingIn}
          onSignIn={() => void signIn()}
          onSignOut={() => void handleSignOut()}
        />
      </div>

      {me.error && (
        <p role="alert" className="mt-4 text-dim">
          Could not load your player.{' '}
          <button
            type="button"
            onClick={() => void refreshMe()}
            className="font-mono text-xs uppercase tracking-[0.14em] text-brand hover:underline"
          >
            Try again
          </button>
        </p>
      )}

      {notice && (
        <p role="status" className="mt-4 border-l-2 border-brand pl-3 text-fg">
          {notice}
        </p>
      )}

      <div className="mt-6">
        <ModePicker me={me.data} starting={starting} onStart={(mode) => void start(mode)} />
      </div>

      <Leaderboard
        data={board.data}
        error={board.error}
        loading={board.isLoading}
        onRetry={() => void refreshBoard()}
      />

      {game && (
        <GameScreen
          key={game.roundId}
          mode={game.mode}
          roundId={game.roundId}
          initial={game.initial}
          starting={starting === 'normal'}
          onFinished={onFinished}
          onPlayAgain={() => void start('normal')}
          onExit={onExit}
        />
      )}
    </>
  )
}
