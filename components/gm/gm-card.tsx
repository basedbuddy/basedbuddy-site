import { gmColors as c, type CardModel } from '@/lib/gm-config'
import { BuddyCharacter } from './buddy-character'

export const CARD_WIDTH = 1200
export const CARD_HEIGHT = 675
const FRAME = 24
export const INNER_WIDTH = CARD_WIDTH - FRAME * 2
export const INNER_HEIGHT = CARD_HEIGHT - FRAME * 2

const label = {
  fontSize: 20,
  fontWeight: 700,
  letterSpacing: 1,
  color: c.muted,
}

const box = {
  border: `2px solid ${c.stroke}`,
  borderRadius: 18,
  background: c.panel,
}

/**
 * The 1200 by 675 GM card. Inline styles and flex only, so the same markup
 * renders in the page and in the next/og share image.
 */
export function GmCard({
  model,
  sans = 'Geist',
  framed = true,
}: {
  model: CardModel
  sans?: string
  /** Adds the page colored frame around the card, as in the share image. */
  framed?: boolean
}) {
  const numberSize = model.current >= 100 ? 60 : 96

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
          gap: 44,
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
            border: `2px solid ${c.stroke}`,
            borderRadius: 24,
          }}
        >
          <BuddyCharacter tier={model.tier} size={352} />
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
                fontSize: 136,
                fontWeight: 700,
                lineHeight: 0.8,
                letterSpacing: -4,
                color: c.white,
              }}
            >
              GM
            </div>
            <div
              style={{
                display: 'block',
                width: 612,
                marginTop: 18,
                fontSize: 36,
                fontWeight: 700,
                lineHeight: 1.1,
                color: c.blueLight,
                overflow: 'hidden',
                whiteSpace: 'nowrap',
                textOverflow: 'ellipsis',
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
              background: c.panel,
              border: `2px solid ${c.green}`,
              borderRadius: 20,
            }}
          >
            <div style={{ display: 'flex', ...label }}>CURRENT STREAK</div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 16,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 14 }}>
                <div
                  style={{
                    display: 'flex',
                    fontSize: numberSize,
                    fontWeight: 700,
                    lineHeight: 1,
                    letterSpacing: -3,
                    color: c.green,
                  }}
                >
                  {String(model.current)}
                </div>
                <div style={{ display: 'flex', fontSize: 30, fontWeight: 700, color: c.green }}>
                  day streak
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <div style={{ display: 'flex', gap: 8 }}>
                  {model.week.map((filled, i) => (
                    <div
                      key={i}
                      style={{
                        width: 32,
                        height: 32,
                        background: filled ? c.green : 'transparent',
                        border: `2px solid ${filled ? c.green : c.greenDim}`,
                      }}
                    />
                  ))}
                </div>
                <div style={{ display: 'flex', fontSize: 16, color: c.muted }}>This week</div>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 32 }}>
            {[
              ['TOTAL GMs', String(model.total)],
              ['BEST STREAK', `${model.best} ${model.best === 1 ? 'day' : 'days'}`],
            ].map(([name, value]) => (
              <div
                key={name}
                style={{
                  flex: 1,
                  display: 'flex',
                  flexDirection: 'column',
                  padding: '12px 24px 14px',
                  ...box,
                }}
              >
                <div style={{ display: 'flex', ...label, fontSize: 18 }}>{name}</div>
                <div
                  style={{
                    display: 'flex',
                    marginTop: 2,
                    fontSize: 36,
                    fontWeight: 700,
                    lineHeight: 1.1,
                    color: c.white,
                  }}
                >
                  {value}
                </div>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex' }}>
            <div
              style={{
                display: 'flex',
                padding: '8px 38px',
                fontSize: 24,
                fontWeight: 700,
                color: c.white,
                background: c.blue,
                borderRadius: 999,
              }}
            >
              {model.pill}
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: 20,
              fontWeight: 700,
            }}
          >
            <span style={{ color: c.light }}>All Roads Lead to Base</span>
            <span style={{ color: c.blueLight }}>@Based_Buddy basedbuddy.dev</span>
          </div>
        </div>
      </div>
    </div>
  )
}
