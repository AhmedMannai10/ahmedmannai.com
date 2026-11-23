import { ImageResponse } from 'next/og'
import { NextRequest } from 'next/server'

export const runtime = 'edge'

// Page link-preview card, in the green set: mist ground, ink title.
// next/og reads TTF/OTF only, so the fonts are the static cuts in assets/fonts,
// bundled with the route (no fetch to Google at request time).
const MIST = '#EEF1EC'
const INK = '#12201A'
const SOFT = '#52605A'
const GREEN = '#2E5E4A'
const LINE = '#DCE2DB'

const bricolageData = fetch(
  new URL('../../../assets/fonts/BricolageGrotesque-SemiBold.ttf', import.meta.url)
).then((res) => res.arrayBuffer())
const figtreeData = fetch(
  new URL('../../../assets/fonts/Figtree-Regular.ttf', import.meta.url)
).then((res) => res.arrayBuffer())
const figtreeMediumData = fetch(
  new URL('../../../assets/fonts/Figtree-Medium.ttf', import.meta.url)
).then((res) => res.arrayBuffer())

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl
  const title = (searchParams.get('title') ?? 'Ahmed Mannai').slice(0, 140)
  const date = (searchParams.get('date') ?? '').slice(0, 40)

  const titleSize = title.length > 60 ? 60 : title.length > 36 ? 72 : 84

  const [bricolage, figtree, figtreeMedium] = await Promise.all([
    bricolageData,
    figtreeData,
    figtreeMediumData,
  ])

  return new ImageResponse(
    <div
      style={{
        width: '1200px',
        height: '630px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '80px 96px',
        backgroundColor: MIST,
        fontFamily: 'Figtree',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', fontSize: 28, color: SOFT }}>
        <div style={{ fontWeight: 500, color: INK }}>Ahmed Mannai</div>
        {date && (
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <div
              style={{
                width: 6,
                height: 6,
                margin: '0 16px',
                borderRadius: 9999,
                backgroundColor: SOFT,
              }}
            />
            <div>{date}</div>
          </div>
        )}
      </div>

      <div
        style={{
          fontFamily: 'Bricolage Grotesque',
          fontSize: titleSize,
          fontWeight: 600,
          color: INK,
          letterSpacing: `${-0.03 * titleSize}px`,
          lineHeight: 1.06,
          maxWidth: 1000,
        }}
      >
        {title}
      </div>

      <div
        style={{
          display: 'flex',
          paddingTop: 28,
          borderTop: `2px solid ${LINE}`,
          fontSize: 26,
          fontWeight: 500,
          color: GREEN,
        }}
      >
        ahmedmannai.com
      </div>
    </div>,
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: 'Bricolage Grotesque', data: bricolage, weight: 600, style: 'normal' },
        { name: 'Figtree', data: figtree, weight: 400, style: 'normal' },
        { name: 'Figtree', data: figtreeMedium, weight: 500, style: 'normal' },
      ],
    }
  )
}
