import { gmColors as c, type CardModel } from '@/lib/gm-config'
import { BuddyCharacter } from './buddy-character'

export const CARD_WIDTH = 1200
export const CARD_HEIGHT = 675
const FRAME = 24
export const INNER_WIDTH = CARD_WIDTH - FRAME * 2
export const INNER_HEIGHT = CARD_HEIGHT - FRAME * 2

const label = (mono: string) => ({
  fontFamily: mono,
  fontSize: 15,
  letterSpacing: 2.5,
  color: c.muted,
})

/**
 * The 1200 by 675 GM card. Inline styles and flex only, so the same markup
 * renders in the page and in the next/og share image.
 */
export function GmCard({
  model,
  sans = 'Geist',
  mono = 'Geist Mono',
  framed = true,
}: {
  model: CardModel
  sans?: string
  mono?: string
  /** Adds the page colored frame around the card, as in the share image. */
  framed?: boolean
}) {
  return (
    <div
      style={{
        width: framed ? CARD_WIDTH : INNER_WIDTH,
        height: framed ? CARD_HEIGHT : INNER_HEIGHT,
        display: 'flex',
        padding: framed ? FRAME : 0,
        background: framed ? c.page : 'transparent',
        fontFamily: sans,
      }}
    >
      <div
        style={{
          flex: 1,
          display: 'flex',
          gap: 48,
          padding: 44,
          background: c.card,
          border: `2px solid ${c.stroke}`,
          borderRadius: 32,
        }}
      >
        <div
          style={{
            width: 400,
            height: 535,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: c.panel,
            borderRadius: 24,
          }}
        >
          <BuddyCharacter tier={model.tier} size={320} />
        </div>

        <div
          style={{
            flex: 1,
            height: 535,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div
              style={{
                display: 'flex',
                fontSize: 130,
                fontWeight: 700,
                lineHeight: 0.82,
                letterSpacing: -5,
                color: c.white,
              }}
            >
              GM
            </div>
            <div
              style={{
                display: 'flex',
                marginTop: 16,
                fontSize: 34,
                lineHeight: 1.15,
                color: c.blueLight,
                fontFamily: mono,
              }}
            >
              {model.address ?? 'Your wallet'}
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              padding: '16px 24px 18px',
              border: `2px solid ${c.green}`,
              borderRadius: 20,
            }}
          >
            <div style={{ display: 'flex', ...label(mono) }}>CURRENT STREAK</div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginTop: 4 }}>
              <div
                style={{
                  display: 'flex',
                  fontSize: 64,
                  fontWeight: 700,
                  lineHeight: 1,
                  letterSpacing: -2,
                  color: c.green,
                }}
              >
                {String(model.current)}
              </div>
              <div style={{ display: 'flex', fontSize: 26, color: c.green }}>
                {model.current === 1 ? 'day' : 'days'}
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginTop: 14 }}>
              <div style={{ display: 'flex', ...label(mono), fontSize: 13 }}>THIS WEEK</div>
              <div style={{ display: 'flex', gap: 8 }}>
                {model.week.map((filled, i) => (
                  <div
                    key={i}
                    style={{
                      width: 24,
                      height: 24,
                      borderRadius: 5,
                      background: filled ? c.green : 'transparent',
                      border: `2px solid ${filled ? c.green : c.greenDim}`,
                    }}
                  />
                ))}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 16 }}>
            {[
              ['TOTAL GMs', model.total],
              ['BEST STREAK', model.best],
            ].map(([name, value]) => (
              <div
                key={name}
                style={{
                  flex: 1,
                  display: 'flex',
                  flexDirection: 'column',
                  padding: '12px 20px 14px',
                  background: c.panel,
                  border: `2px solid ${c.stroke}`,
                  borderRadius: 16,
                }}
              >
                <div style={{ display: 'flex', ...label(mono), fontSize: 13 }}>{name}</div>
                <div
                  style={{
                    display: 'flex',
                    marginTop: 4,
                    fontSize: 40,
                    fontWeight: 700,
                    lineHeight: 1,
                    color: c.light,
                  }}
                >
                  {String(value)}
                </div>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex' }}>
            <div
              style={{
                display: 'flex',
                padding: '8px 20px',
                fontSize: 22,
                fontWeight: 700,
                color: model.pillColor ?? c.muted,
                border: `2px solid ${model.pillColor ?? c.stroke}`,
                borderRadius: 999,
              }}
            >
              {model.pill}
            </div>
          </div>

          <div style={{ display: 'flex', gap: 14, fontSize: 18, color: c.muted }}>
            <span>Based Buddy</span>
            <span>|</span>
            <span>All Roads Lead to Base</span>
          </div>
        </div>
      </div>
    </div>
  )
}
