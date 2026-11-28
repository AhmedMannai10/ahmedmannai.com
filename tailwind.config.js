// @ts-check
const { fontFamily } = require('tailwindcss/defaultTheme')
const colors = require('tailwindcss/colors')

// Prose runs the site's faces: Bricolage Grotesque headings, Figtree paragraphs,
// mono only where the old reading pages still use it for table heads.
const displayFont = 'var(--font-bricolage), ui-sans-serif, system-ui, sans-serif'
const monoFont = 'var(--font-jetbrains-mono), ui-monospace, monospace'

/** @type {import("tailwindcss/types").Config } */
module.exports = {
  content: [
    './node_modules/pliny/**/*.js',
    './app/**/*.{js,ts,jsx,tsx}',
    './pages/**/*.{js,ts,tsx}',
    './components/**/*.{js,ts,tsx}',
    './layouts/**/*.{js,ts,tsx}',
    './data/**/*.mdx',
  ],
  darkMode: 'class',
  // `hover:` only applies where there is a real pointer. On touch a hover sticks
  // after the tap; press feedback there is the `.press-*` utilities' job.
  future: {
    hoverOnlyWhenSupported: true,
  },
  theme: {
    extend: {
      lineHeight: {
        11: '2.75rem',
        12: '3rem',
        13: '3.25rem',
        14: '3.5rem',
      },
      fontFamily: {
        sans: ['var(--font-figtree)', ...fontFamily.sans],
        display: ['var(--font-bricolage)', ...fontFamily.sans],
        mono: ['var(--font-jetbrains-mono)', ...fontFamily.mono],
        // Stand-in for Ahmed's own handwriting until it is traced as SVG.
        hand: ['var(--font-caveat)', 'cursive'],
      },
      spacing: {
        4.5: '1.125rem',
        5.5: '1.375rem',
      },
      maxWidth: {
        wrap: '1168px', // 1120 content + 2 × 24 gutter
      },
      borderRadius: {
        tile: '28px',
        card: '20px',
        thumb: '14px',
      },
      colors: {
        // ── The green set (picked Nov 21, 2026). Flat muted green with cream on
        // the stages, a mist ground everywhere else, never pure white, never a
        // saturated emerald.
        forest: {
          DEFAULT: '#202E28', // tiles, closing band, primary button
          hi: '#2C3E36', // primary button hover
          deep: '#121B17', // phone bezels on the green
        },
        cream: {
          DEFAULT: '#FAF4E8', // type and buttons on forest
          soft: '#B9C2B8', // body copy on forest
          faint: '#93A096', // placeholders on forest
        },
        mist: {
          DEFAULT: '#EEF1EC', // page ground
          hi: '#F7F8F5', // cards, fields, the portrait ring
        },
        green: {
          DEFAULT: '#2E5E4A', // links, hand marks, focus ring
          hover: '#1F4435',
        },
        note: '#F3D777', // handwritten notes on forest
        ink: '#12201A',
        body: '#2E3B35',
        soft: '#52605A',
        faint: '#7A877F',
        line: {
          DEFAULT: '#DCE2DB',
          strong: '#C2CBC3',
        },
        status: {
          live: '#1E9E5A',
          sale: '#2F6FEB',
          building: '#C98A12',
          shelved: '#8A948F',
        },

        // ── Legacy names, remapped onto the green set so the reading pages
        // (blog, apps, videos, about) pick it up before they are redesigned.
        signal: {
          DEFAULT: '#2E5E4A',
          hover: '#1F4435',
          press: '#1A3A2D',
          dark: '#2E5E4A',
        },
        accent: {
          DEFAULT: '#2E5E4A',
          hover: '#1F4435',
          dark: '#2E5E4A',
          'dark-hover': '#1F4435',
        },
        panel: {
          base: '#EEF1EC',
          sub: '#E6EBE5',
          line: '#DCE2DB',
          soft: '#E2E7E1',
        },
        // ── Instrument panel — dark theme
        'panel-dark': {
          base: '#0E0F10',
          sub: '#111314',
          sub2: '#16181A',
          line: '#26282A',
          line2: '#3A3C3E',
        },

        text: {
          primary: '#12201A',
          secondary: '#52605A',
          tertiary: '#616D66',
          inverse: '#ECEAE4',
          'inverse-secondary': '#9C9891',
          'inverse-tertiary': '#6F6C67',
          'inverse-bright': '#B9B5AD',
        },

        // ── Retained: referenced by pliny components and the not-yet-redesigned
        // reading pages (blog, videos, about). Remapped onto the new palette.
        paper: '#EEF1EC',
        graphite: '#0E0F10',
        bone: '#ECEAE4',
        stone: '#7A877F',
        primary: {
          50: '#FAFAFA',
          100: '#F5F5F5',
          200: '#E5E5E5',
          300: '#D4D4D4',
          400: '#A3A3A3',
          500: '#737373',
          600: '#16181B',
          700: '#16181B',
          800: '#0E0F10',
          900: '#0E0F10',
        },
        bg: {
          base: '#EEF1EC',
          subtle: '#E6EBE5',
          muted: '#E2E7E1',
        },
        dark: {
          base: '#0E0F10',
          subtle: '#111314',
          muted: '#16181A',
        },
        border: {
          light: '#E2E7E1',
          DEFAULT: '#DCE2DB',
          dark: '#26282A',
          'dark-subtle': '#3A3C3E',
        },
        gray: colors.gray,
      },
      typography: ({ theme }) => ({
        DEFAULT: {
          css: {
            color: theme('colors.text.primary'),
            a: {
              color: theme('colors.signal.DEFAULT'),
              textDecoration: 'underline',
              textDecorationThickness: '1px',
              textUnderlineOffset: '2px',
              '&:hover': {
                color: theme('colors.signal.hover'),
                textDecorationThickness: '2px',
              },
              code: {
                color: theme('colors.signal.DEFAULT'),
              },
            },
            'h1,h2': {
              fontWeight: '700',
              letterSpacing: '-0.02em',
              color: theme('colors.text.primary'),
            },
            h3: {
              fontWeight: '700',
              color: theme('colors.text.primary'),
            },
            'h1,h2,h3,h4,h5,h6': {
              fontFamily: displayFont,
            },
            // Every section of an article opens on a hairline, the way the
            // panels elsewhere on the site are divided.
            h2: {
              marginTop: '3rem',
              paddingTop: '2rem',
              borderTopWidth: '1px',
              borderTopColor: theme('colors.panel.line'),
            },
            // Posts that already separate their sections with `---` get one
            // rule, not two.
            'hr + h2': {
              marginTop: '2rem',
              paddingTop: '0',
              borderTopWidth: '0',
            },
            strong: {
              color: theme('colors.text.primary'),
              fontWeight: '600',
            },
            blockquote: {
              fontStyle: 'normal',
              fontWeight: '400',
              color: theme('colors.text.secondary'),
              borderLeftWidth: '2px',
              borderLeftColor: theme('colors.signal.DEFAULT'),
              paddingLeft: '1.25rem',
            },
            'blockquote p:first-of-type::before': { content: 'none' },
            'blockquote p:last-of-type::after': { content: 'none' },
            hr: {
              borderColor: theme('colors.panel.line'),
            },
            'ul > li::marker': {
              color: theme('colors.text.tertiary'),
            },
            'ol > li::marker': {
              color: theme('colors.text.tertiary'),
            },
            thead: {
              borderBottomColor: theme('colors.panel.line'),
              backgroundColor: theme('colors.mist.DEFAULT'),
            },
            'thead th': {
              fontFamily: theme('fontFamily.sans').join(', '),
              fontSize: '14px',
              fontWeight: '600',
              letterSpacing: '0',
              textTransform: 'none',
              color: theme('colors.soft'),
              paddingTop: '0.75rem',
              paddingBottom: '0.75rem',
              paddingLeft: '1rem',
              paddingRight: '1rem',
            },
            'tbody td': {
              paddingTop: '0.75rem',
              paddingBottom: '0.75rem',
              paddingLeft: '1rem',
              paddingRight: '1rem',
            },
            'thead th:first-child, tbody td:first-child': {
              paddingLeft: '1rem',
            },
            'thead th:last-child, tbody td:last-child': {
              paddingRight: '1rem',
            },
            'tbody tr': {
              borderBottomColor: theme('colors.panel.soft'),
            },
            img: {
              borderRadius: '14px',
            },
            figcaption: {
              fontFamily: theme('fontFamily.sans').join(', '),
              fontSize: '14px',
              letterSpacing: '0',
              textTransform: 'none',
              color: theme('colors.soft'),
            },
            code: {
              color: theme('colors.text.primary'),
              backgroundColor: theme('colors.panel.sub'),
              padding: '0.15rem 0.35rem',
              borderRadius: '6px',
              fontWeight: '500',
            },
            'code::before': { content: 'none' },
            'code::after': { content: 'none' },
            pre: {
              // Typography's stock --tw-prose-pre-code is gray-200, picked for
              // the plugin's dark pre background. This block is mist-sub, so any
              // text Prism doesn't tokenise (bare identifiers) came out nearly
              // invisible. Set it explicitly to the body ink.
              color: theme('colors.text.primary'),
              backgroundColor: theme('colors.panel.sub'),
              border: `1px solid ${theme('colors.panel.line')}`,
              borderRadius: '14px',
            },
            'pre code': {
              backgroundColor: 'transparent',
              padding: '0',
              borderRadius: '0',
              fontWeight: '400',
            },
          },
        },
        invert: {
          css: {
            color: theme('colors.text.inverse'),
            a: {
              color: theme('colors.signal.DEFAULT'),
              textDecoration: 'underline',
              textDecorationThickness: '1px',
              textUnderlineOffset: '2px',
              '&:hover': {
                color: theme('colors.signal.hover'),
                textDecorationThickness: '2px',
              },
              code: {
                color: theme('colors.signal.DEFAULT'),
              },
            },
            'h1,h2,h3,h4,h5,h6': {
              color: theme('colors.text.inverse'),
              fontFamily: displayFont,
            },
            h2: {
              borderTopColor: theme('colors.panel-dark.line'),
            },
            strong: {
              color: theme('colors.text.inverse'),
            },
            blockquote: {
              color: theme('colors.text.inverse-secondary'),
              borderLeftColor: theme('colors.signal.DEFAULT'),
            },
            hr: {
              borderColor: theme('colors.panel-dark.line'),
            },
            'ul > li::marker': {
              color: theme('colors.text.inverse-tertiary'),
            },
            'ol > li::marker': {
              color: theme('colors.text.inverse-tertiary'),
            },
            thead: {
              borderBottomColor: theme('colors.panel-dark.line'),
            },
            'thead th': {
              color: theme('colors.text.inverse-tertiary'),
            },
            'tbody tr': {
              borderBottomColor: theme('colors.panel-dark.line'),
            },
            figcaption: {
              color: theme('colors.text.inverse-tertiary'),
            },
            code: {
              color: theme('colors.text.inverse'),
              backgroundColor: theme('colors.panel-dark.sub2'),
            },
            pre: {
              color: theme('colors.text.inverse'),
              backgroundColor: theme('colors.panel-dark.sub'),
              border: `1px solid ${theme('colors.panel-dark.line')}`,
            },
          },
        },
      }),
      // ── Motion. The stock curves are too soft to read as deliberate, so
      // `ease-out` (anything entering or leaving) and `ease-in-out` (anything
      // moving on screen) are replaced. Nothing here uses `ease-in`.
      transitionTimingFunction: {
        out: 'cubic-bezier(0.23, 1, 0.32, 1)',
        'in-out': 'cubic-bezier(0.77, 0, 0.175, 1)',
      },
      keyframes: {
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.35' },
        },
        // A gauge coming up from its baseline. Pair with `origin-bottom`.
        rise: {
          from: { transform: 'scaleY(0)' },
        },
      },
      animation: {
        blink: 'blink 2.4s ease-in-out infinite',
        rise: 'rise 500ms cubic-bezier(0.23, 1, 0.32, 1) backwards',
      },
    },
  },
  plugins: [require('@tailwindcss/forms'), require('@tailwindcss/typography')],
}
