import { ImageResponse } from 'next/og'

export const alt = 'Sarang Rajput — Developer, Product Builder & Technology Explorer'
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          background: 'linear-gradient(145deg, #111416 0%, #090a0b 62%, #1a1e20 100%)',
          color: '#e8e8e3',
          fontFamily: 'sans-serif',
          border: '1px solid rgba(197, 138, 104, 0.25)',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: 18,
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: '#93999a',
          }}
        >
          <span style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span
              style={{
                width: 10,
                height: 10,
                borderRadius: 9999,
                background: '#c58a68',
              }}
            />
            Developer · Product Builder · Technology Explorer
          </span>
          <span style={{ color: '#c58a68' }}>01 / 08 — 2026</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div
            style={{
              fontSize: 104,
              fontWeight: 800,
              lineHeight: 0.9,
              letterSpacing: '-0.04em',
              color: '#e5e8e7',
              textTransform: 'uppercase',
            }}
          >
            SARANG
          </div>
          <div
            style={{
              fontSize: 104,
              fontWeight: 800,
              lineHeight: 0.9,
              letterSpacing: '-0.04em',
              color: '#c58a68',
              textTransform: 'uppercase',
            }}
          >
            RAJPUT
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            borderTop: '1px solid rgba(174, 180, 183, 0.2)',
            paddingTop: 24,
            fontSize: 20,
            color: '#aeb4b7',
          }}
        >
          <span>Khelyug — The Sports OS · EcoGrid AI · AgentShield · LabTrack</span>
          <span style={{ color: '#93999a', fontSize: 16, letterSpacing: '0.14em' }}>
            MAHARASHTRA, INDIA
          </span>
        </div>
      </div>
    ),
    { ...size },
  )
}
