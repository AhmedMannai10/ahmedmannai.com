const { withContentlayer } = require('next-contentlayer2')

const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
})

// You might need to insert additional domains in script-src if you are using external services
const ContentSecurityPolicy = `
  default-src 'self';
  script-src 'self' 'unsafe-eval' 'unsafe-inline' giscus.app analytics.umami.is app.cal.com va.vercel-scripts.com;
  style-src 'self' 'unsafe-inline';
  img-src * blob: data:;
  media-src *.s3.amazonaws.com;
  connect-src *;
  font-src 'self';
  frame-src giscus.app youtube-nocookie.com app.cal.com
`

const securityHeaders = [
  // https://developer.mozilla.org/en-US/docs/Web/HTTP/CSP
  {
    key: 'Content-Security-Policy',
    value: ContentSecurityPolicy.replace(/\n/g, ''),
  },
  // https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Referrer-Policy
  {
    key: 'Referrer-Policy',
    value: 'strict-origin-when-cross-origin',
  },
  // https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-Frame-Options
  {
    key: 'X-Frame-Options',
    value: 'DENY',
  },
  // https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-Content-Type-Options
  {
    key: 'X-Content-Type-Options',
    value: 'nosniff',
  },
  // https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-DNS-Prefetch-Control
  {
    key: 'X-DNS-Prefetch-Control',
    value: 'on',
  },
  // https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Strict-Transport-Security
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=31536000; includeSubDomains',
  },
  // https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Feature-Policy
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=()',
  },
]

const output = process.env.EXPORT ? 'export' : undefined
const basePath = process.env.BASE_PATH || undefined
const unoptimized = process.env.UNOPTIMIZED ? true : undefined

/**
 * @type {import('next/dist/next-server/server/config').NextConfig}
 **/
module.exports = () => {
  const plugins = [withContentlayer, withBundleAnalyzer]
  return plugins.reduce((acc, next) => next(acc), {
    output,
    basePath,
    reactStrictMode: true,
    async redirects() {
      return [
        // Route move: /projects -> /apps. The old detail slugs were derived
        // from the full title, so they are mapped explicitly.
        { source: '/projects', destination: '/apps', permanent: true },
        {
          source: '/projects/sportzme---find-sport-play-now',
          destination: '/apps',
          permanent: true,
        },
        {
          source: '/projects/tantap---business-relationship-management',
          destination: '/apps',
          permanent: true,
        },
        { source: '/projects/:slug', destination: '/apps', permanent: true },
        // Only SkillScan keeps a page of its own (Nov 2026).
        { source: '/apps/sportzme', destination: '/apps', permanent: true },
        { source: '/apps/tantap', destination: '/apps', permanent: true },
      ]
    },
    async rewrites() {
      return [
        {
          source: '/ingest/static/:path*',
          destination: 'https://eu-assets.i.posthog.com/static/:path*',
        },
        {
          source: '/ingest/array/:path*',
          destination: 'https://eu-assets.i.posthog.com/array/:path*',
        },
        {
          source: '/ingest/:path*',
          destination: 'https://eu.i.posthog.com/:path*',
        },
      ]
    },
    skipTrailingSlashRedirect: true,
    pageExtensions: ['ts', 'tsx', 'js', 'jsx', 'md', 'mdx'],
    eslint: {
      dirs: ['app', 'components', 'layouts', 'scripts'],
    },
    images: {
      remotePatterns: [
        {
          protocol: 'https',
          hostname: 'picsum.photos',
        },
        {
          protocol: 'https',
          hostname: 'img.youtube.com',
        },
      ],
      unoptimized,
    },
    async headers() {
      return [
        {
          source: '/(.*)',
          headers: securityHeaders,
        },
        {
          // Lead-magnet PDFs must not compete with the post they belong to.
          // Without this Google can rank the file above the page and the
          // email capture never gets seen.
          source: '/static/:path*.pdf',
          headers: [{ key: 'X-Robots-Tag', value: 'noindex' }],
        },
      ]
    },
    webpack: (config, options) => {
      config.module.rules.push({
        test: /\.svg$/,
        use: ['@svgr/webpack'],
      })

      // Fix contentlayer's assert syntax after build
      if (options.isServer && options.dev === false) {
        const originalEntry = config.entry
        config.entry = async () => {
          const entries = await originalEntry()
          // Run fix script after contentlayer generates files
          const { execSync } = require('child_process')
          try {
            execSync('node ./scripts/fix-contentlayer.mjs', { stdio: 'inherit' })
          } catch (e) {
            // Ignore errors if .contentlayer doesn't exist yet
          }
          return entries
        }
      }

      return config
    },
  })
}
