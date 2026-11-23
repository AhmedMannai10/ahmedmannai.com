import { sortPosts, allCoreContent } from 'pliny/utils/contentlayer'
import { allBlogs } from 'contentlayer/generated'
import Main from './Main'
import { Metadata } from 'next'
import siteMetadata from '@/data/siteMetadata'

// The homepage title skips the `%s | Ahmed Mannai` template; siteMetadata.title
// stays the bare name because it feeds that template, the OG site name and the feed.
const homeTitle = 'Ahmed Mannai, product engineer and founder'

export const metadata: Metadata = {
  title: { absolute: homeTitle },
  description: siteMetadata.description,
  keywords: siteMetadata.keywords || [],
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
  openGraph: {
    title: homeTitle,
    description: siteMetadata.description,
    url: siteMetadata.siteUrl,
    siteName: siteMetadata.title,
    images: [{ url: `${siteMetadata.siteUrl}/opengraph-image`, width: 1200, height: 630 }],
    locale: siteMetadata.locale || 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: homeTitle,
    description: siteMetadata.description,
    images: [`${siteMetadata.siteUrl}/opengraph-image`],
    creator: siteMetadata.x ? `@${siteMetadata.x.split('/').pop()}` : undefined,
  },
  alternates: {
    canonical: siteMetadata.siteUrl,
  },
}

export default async function Page() {
  const sortedPosts = sortPosts(allBlogs)
  const posts = allCoreContent(sortedPosts)
  return <Main posts={posts} />
}
