import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'

export const OG_SIZE = { width: 1200, height: 630 }

const BG = '#0A0B0D'
const HAIRLINE = '#1E2128'
const BASE_BLUE = '#0052FF'
const TEXT = '#E8EAED'
const MUTED = '#8A8F98'

const assetsDir = join(process.cwd(), 'assets', 'og')

async function asset(name: string) {
  return readFile(join(assetsDir, name))
}

function dataUrl(buffer: Buffer, mime: string) {
  return `data:${mime};base64,${buffer.toString('base64')}`
}

export async function renderOgImage() {
  const [profile, banner, geistBold, geistRegular, geistMono] =
    await Promise.all([
      asset('profile.png'),
      asset('banner-strip.jpg'),
      asset('Geist-Bold.woff'),
      asset('Geist-Regular.woff'),
      asset('GeistMono-Medium.woff'),
    ])

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          position: 'relative',
          background: BG,
          fontFamily: 'Geist',
        }}
      >
        {/* Inset hairline border */}
        <div
          style={{
            position: 'absolute',
            top: 24,
            left: 24,
            right: 24,
            bottom: 24,
            border: `1px solid ${HAIRLINE}`,
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <div
            style={{
              display: 'flex',
              flex: 1,
              alignItems: 'center',
              padding: '0 56px',
            }}
          >
            {/* Profile picture in a square frame */}
            <div
              style={{
                display: 'flex',
                width: 288,
                height: 288,
                border: `1px solid ${HAIRLINE}`,
                padding: 8,
                background: '#111317',
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={dataUrl(profile, 'image/png')}
                width={270}
                height={270}
                alt=""
                style={{ width: 270, height: 270 }}
              />
            </div>

            {/* Text column */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                height: 288,
                marginLeft: 56,
                flex: 1,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  fontSize: 104,
                  fontWeight: 700,
                  color: TEXT,
                  letterSpacing: '-0.045em',
                  lineHeight: 1,
                }}
              >
                BASED BUDDY
              </div>
              <div
                style={{
                  display: 'flex',
                  marginTop: 24,
                  fontSize: 38,
                  fontWeight: 400,
                  color: MUTED,
                  letterSpacing: '-0.01em',
                }}
              >
                From the Patch to Onchain.
              </div>
              <div
                style={{
                  display: 'flex',
                  marginTop: 'auto',
                  fontFamily: 'Geist Mono',
                  fontSize: 24,
                  color: BASE_BLUE,
                  letterSpacing: '0.02em',
                }}
              >
                basedbuddy.dev
              </div>
            </div>
          </div>

          {/* Banner strip */}
          <div
            style={{
              display: 'flex',
              width: 1150,
              height: 140,
              borderTop: `1px solid ${HAIRLINE}`,
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={dataUrl(banner, 'image/jpeg')}
              width={1150}
              height={139}
              alt=""
              style={{ width: 1150, height: 139, objectFit: 'cover' }}
            />
          </div>
        </div>

        {/* Base blue bar along the bottom edge */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 0,
            height: 8,
            background: BASE_BLUE,
            display: 'flex',
          }}
        />
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [
        { name: 'Geist', data: geistBold, weight: 700, style: 'normal' },
        { name: 'Geist', data: geistRegular, weight: 400, style: 'normal' },
        { name: 'Geist Mono', data: geistMono, weight: 500, style: 'normal' },
      ],
    },
  )
}
