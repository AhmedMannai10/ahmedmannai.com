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
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 512 512"
          width={36}
          height={36}
          style={{ marginRight: 14 }}
        >
          <rect width="512" height="512" rx="128" fill="#202E28" />
          <path
            fill="#FAF4E8"
            d="M109.80 345.76L72.81 345.76L134.55 166.24L179.70 166.24L241.45 345.76L204.18 345.76L157.67 194.80L156.04 194.80L109.80 345.76ZM213.98 310.13L104.36 310.13L104.36 284.56L213.98 284.56L213.98 310.13ZM280.07 345.76L247.70 345.76L247.70 166.24L300.20 166.24L344.81 306.32L345.35 306.32L389.14 166.24L439.19 166.24L439.19 345.76L406.82 345.76L406.82 201.06L406.28 201.06L359.50 345.76L327.13 345.76L280.62 201.06L280.07 201.06L280.07 345.76Z"
          />
        </svg>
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
