import { ImageResponse } from 'next/og'

export const alt = 'Photo journal — Views I loved and took back with me, by Jatin Verma'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        width: '100%',
        height: '100%',
        padding: '68px 80px',
        background: '#ffffff',
        color: '#1a1a1a',
        fontFamily: 'sans-serif',
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ color: '#777777', fontSize: 22, marginBottom: 50 }}>Photo journal</div>
        <div style={{ display: 'flex', flexDirection: 'column', fontSize: 78, fontWeight: 600, letterSpacing: '-3px', lineHeight: 1.08 }}>
          <div>Views I loved and</div>
          <div style={{ color: '#8e8e8e' }}>took back with me</div>
        </div>
      </div>
      <div style={{ fontSize: 24, color: '#1a1a1a' }}>by Jatin Verma</div>
    </div>,
    size,
  )
}
