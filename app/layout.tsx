import 'css/tailwind.css'
import 'pliny/search/algolia.css'
import 'remark-github-blockquote-alert/alert.css'
import { Analytics } from '@vercel/analytics/react'

import { Bricolage_Grotesque, Figtree, Caveat, JetBrains_Mono } from 'next/font/google'
import { SearchProvider, SearchConfig } from 'pliny/search'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import siteMetadata from '@/data/siteMetadata'
import { ThemeProviders } from './theme-providers'
import { Metadata } from 'next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import PostHogInit from '@/components/PostHogInit'

// Variable, with the optical-size axis: big headlines tighten, small ones open up.
const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  axes: ['opsz'],
  display: 'swap',
  variable: '--font-bricolage',
})

const figtree = Figtree({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  display: 'swap',
  variable: '--font-figtree',
})

// Stand-in for Ahmed's handwriting on the hand-drawn notes.
const caveat = Caveat({
  subsets: ['latin'],
  weight: ['600'],
  display: 'swap',
  variable: '--font-caveat',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  display: 'swap',
  variable: '--font-jetbrains-mono',
})

export const metadata: Metadata = {
  metadataBase: new URL(siteMetadata.siteUrl),
  title: {
    default: siteMetadata.title,
    template: `%s | ${siteMetadata.title}`,
  },
  description: siteMetadata.description,
  keywords: siteMetadata.keywords || [],
  authors: [{ name: siteMetadata.author, url: siteMetadata.siteUrl }],
  creator: siteMetadata.author,
  publisher: siteMetadata.author,
  openGraph: {
    title: siteMetadata.title,
    description: siteMetadata.description,
    url: './',
    siteName: siteMetadata.title,
    locale: siteMetadata.locale || 'en_US',
    type: 'website',
  },
  alternates: {
    canonical: './',
    types: {
      'application/rss+xml': `${siteMetadata.siteUrl}/feed.xml`,
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  twitter: {
    card: 'summary_large_image',
    title: siteMetadata.title,
    description: siteMetadata.description,
    creator: siteMetadata.x ? `@${siteMetadata.x.split('/').pop()}` : undefined,
  },
  verification: {
    // Add verification codes here when you have them
    // google: 'your-google-verification-code',
    // yandex: 'your-yandex-verification-code',
    // yahoo: 'your-yahoo-verification-code',
    // other: {
    //   'facebook-domain-verification': 'your-facebook-verification-code',
    // },
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const basePath = process.env.BASE_PATH || ''

  return (
    <html
      lang={siteMetadata.language}
      className={`${bricolage.variable} ${figtree.variable} ${caveat.variable} ${jetbrainsMono.variable} motion-safe:scroll-smooth`}
      suppressHydrationWarning
    >
      <link rel="icon" type="image/svg+xml" href={`${basePath}/static/favicons/favicon.svg`} />
      <link
        rel="apple-touch-icon"
        sizes="180x180"
        href={`${basePath}/static/favicons/apple-touch-icon.png`}
      />
      <link
        rel="icon"
        type="image/png"
        sizes="32x32"
        href={`${basePath}/static/favicons/favicon-32x32.png`}
      />
      <link
        rel="icon"
        type="image/png"
        sizes="16x16"
        href={`${basePath}/static/favicons/favicon-16x16.png`}
      />
      <link rel="manifest" href={`${basePath}/static/favicons/site.webmanifest`} />
      <link
        rel="mask-icon"
        href={`${basePath}/static/favicons/safari-pinned-tab.svg`}
        color="#202E28"
      />
      <meta name="msapplication-TileColor" content="#202E28" />
      <meta name="theme-color" content="#EEF1EC" />
      <link rel="alternate" type="application/rss+xml" href={`${basePath}/feed.xml`} />
      <body className="grain bg-mist font-sans text-[17px] leading-[1.55] text-body antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              name: siteMetadata.authorInfo?.name || siteMetadata.author,
              jobTitle: siteMetadata.authorInfo?.jobTitle || 'Product engineer and founder',
              description: siteMetadata.description,
              worksFor: {
                '@type': 'Organization',
                name: siteMetadata.authorInfo?.company || '1MoreThing Ventures',
              },
              email: siteMetadata.authorInfo?.email || siteMetadata.email,
              image: siteMetadata.authorInfo?.image || siteMetadata.siteLogo,
              url: siteMetadata.siteUrl,
              knowsAbout: [
                'Flutter',
                'Supabase',
                'PostgreSQL',
                'Terraform',
                'Google Cloud Platform',
                'Microsoft Azure',
                'Amazon Web Services',
                'App Store review',
                'Pose estimation',
                'Retrieval-augmented generation',
              ],
              sameAs:
                siteMetadata.authorInfo?.sameAs ||
                [
                  siteMetadata.github,
                  siteMetadata.x,
                  siteMetadata.linkedin,
                  siteMetadata.youtube,
                ].filter(Boolean),
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'WebSite',
              name: siteMetadata.title,
              description: siteMetadata.description,
              url: siteMetadata.siteUrl,
              inLanguage: 'en-US',
              author: {
                '@type': 'Person',
                name: siteMetadata.author,
              },
              publisher: {
                '@type': 'Person',
                name: siteMetadata.author,
              },
              potentialAction: {
                '@type': 'SearchAction',
                target: {
                  '@type': 'EntryPoint',
                  urlTemplate: `${siteMetadata.siteUrl}/search?q={search_term_string}`,
                },
                'query-input': 'required name=search_term_string',
              },
            }),
          }}
        />
        <PostHogInit />
        <Analytics />
        <SpeedInsights />
        <ThemeProviders>
          {/* Full-bleed shell. The reading routes put themselves back inside the
              1280 chassis with their own layout.tsx (SectionContainer). */}
          <div className="flex min-h-screen flex-col justify-between">
            <SearchProvider searchConfig={siteMetadata.search as SearchConfig}>
              <Header />
              <main className="mb-auto">{children}</main>
            </SearchProvider>
            <Footer />
          </div>
        </ThemeProviders>
      </body>
    </html>
  )
}
