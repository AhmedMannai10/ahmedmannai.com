import { ImageResponse } from 'next/og'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

// Home link-preview card, in the green set: forest ground, cream type.
// next/og reads TTF/OTF only, so the fonts are the static cuts in assets/fonts.
export const alt = 'Ahmed Mannai. Product engineer and founder.'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

const FOREST = '#202E28'
const CREAM = '#FAF4E8'
const CREAM_SOFT = '#B9C2B8'
const CREAM_FAINT = '#93A096'

export default async function Image() {
  const fonts = join(process.cwd(), 'assets/fonts')
  const [bricolage, figtree, figtreeMedium] = await Promise.all([
    readFile(join(fonts, 'BricolageGrotesque-SemiBold.ttf')),
    readFile(join(fonts, 'Figtree-Regular.ttf')),
    readFile(join(fonts, 'Figtree-Medium.ttf')),
  ])

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '88px 96px 80px',
        backgroundColor: FOREST,
        fontFamily: 'Figtree',
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div
          style={{
            fontFamily: 'Bricolage Grotesque',
            fontSize: 112,
            fontWeight: 600,
            color: CREAM,
            letterSpacing: '-3.4px',
            lineHeight: 1,
          }}
        >
          Ahmed Mannai
        </div>
        <div
          style={{
            marginTop: 36,
            fontSize: 44,
            fontWeight: 500,
            color: CREAM,
            lineHeight: 1.2,
          }}
        >
          Product engineer and founder.
        </div>
        <div
          style={{
            marginTop: 14,
            fontSize: 36,
            color: CREAM_SOFT,
            lineHeight: 1.3,
            maxWidth: 820,
          }}
        >
          I build the app and the infrastructure behind it.
        </div>
      </div>
      <div style={{ fontSize: 26, color: CREAM_FAINT }}>ahmedmannai.com</div>
    </div>,
    {
      ...size,
      fonts: [
        { name: 'Bricolage Grotesque', data: bricolage, weight: 600, style: 'normal' },
        { name: 'Figtree', data: figtree, weight: 400, style: 'normal' },
        { name: 'Figtree', data: figtreeMedium, weight: 500, style: 'normal' },
      ],
    }
  )
}
