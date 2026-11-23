import 'css/prism.css'
import 'katex/dist/katex.css'
import 'remark-github-blockquote-alert/alert.css'

import PageTitle from '@/components/PageTitle'
import { components } from '@/components/MDXComponents'
import { MDXLayoutRenderer } from 'pliny/mdx-components'
import { sortPosts, coreContent, allCoreContent } from 'pliny/utils/contentlayer'
import { allBlogs, allAuthors } from 'contentlayer/generated'
import type { Authors, Blog } from 'contentlayer/generated'
import PostSimple from '@/layouts/PostSimple'
import PostLayout from '@/layouts/PostLayout'
import PostBanner from '@/layouts/PostBanner'
import { Metadata } from 'next'
import siteMetadata from '@/data/siteMetadata'
import { notFound } from 'next/navigation'

const defaultLayout = 'PostLayout'
const layouts = {
  PostSimple,
  PostLayout,
  PostBanner,
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string[] }
}): Promise<Metadata | undefined> {
  const slug = decodeURI(params.slug.join('/'))
  const post = allBlogs.find((p) => p.slug === slug)
  const authorList = post?.authors || ['default']
  const authorDetails = authorList.map((author) => {
    const authorResults = allAuthors.find((p) => p.slug === author)
    return coreContent(authorResults as Authors)
  })
  if (!post) {
    return
  }

  const publishedAt = new Date(post.date).toISOString()
  const modifiedAt = new Date(post.lastmod || post.date).toISOString()
  const authors = authorDetails.map((author) => author.name)

  const postUrl = `${siteMetadata.siteUrl}/blog/${post.slug}`
  const canonicalUrl = post.canonicalUrl || postUrl

  // Dynamic OG image via API route; fall back to post images if explicitly set
  const dateFormatted = new Date(post.date).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })
  const dynamicOgUrl = `${siteMetadata.siteUrl}/api/og?title=${encodeURIComponent(post.title)}&date=${encodeURIComponent(dateFormatted)}`
  const ogImageUrl =
    post.images && post.images.length > 0
      ? typeof post.images === 'string'
        ? post.images.includes('http')
          ? post.images
          : siteMetadata.siteUrl + post.images
        : post.images[0].includes('http')
          ? post.images[0]
          : siteMetadata.siteUrl + post.images[0]
      : dynamicOgUrl

  return {
    title: post.title,
    description: post.summary,
    keywords: post.tags || siteMetadata.keywords || [],
    authors:
      authors.length > 0 ? authors.map((name) => ({ name })) : [{ name: siteMetadata.author }],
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
      title: post.title,
      description: post.summary,
      siteName: siteMetadata.title,
      locale: siteMetadata.locale || 'en_US',
      type: 'article',
      publishedTime: publishedAt,
      modifiedTime: modifiedAt,
      url: postUrl,
      images: [{ url: ogImageUrl, width: 1200, height: 630, alt: post.title }],
      authors: authors.length > 0 ? authors : [siteMetadata.author],
      tags: post.tags || [],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.summary,
      images: [ogImageUrl],
      creator: siteMetadata.x ? `@${siteMetadata.x.split('/').pop()}` : undefined,
    },
    alternates: {
      canonical: canonicalUrl,
    },
  }
}

export const generateStaticParams = async () => {
  return allBlogs.map((p) => ({ slug: p.slug.split('/').map((name) => decodeURI(name)) }))
}

export default async function Page({ params }: { params: { slug: string[] } }) {
  const slug = decodeURI(params.slug.join('/'))
  // Filter out drafts in production
  const sortedCoreContents = allCoreContent(sortPosts(allBlogs))
  const postIndex = sortedCoreContents.findIndex((p) => p.slug === slug)
  if (postIndex === -1) {
    return notFound()
  }

  const prev = sortedCoreContents[postIndex + 1]
  const next = sortedCoreContents[postIndex - 1]
  const post = allBlogs.find((p) => p.slug === slug) as Blog
  const authorList = post?.authors || ['default']
  const authorDetails = authorList.map((author) => {
    const authorResults = allAuthors.find((p) => p.slug === author)
    return coreContent(authorResults as Authors)
  })
  const mainContent = coreContent(post)
  const jsonLd = post.structuredData
  jsonLd['author'] = authorDetails.map((author) => {
    return {
      '@type': 'Person',
      name: author.name,
      url: siteMetadata.siteUrl,
    }
  })
  // Add publisher information
  jsonLd['publisher'] = {
    '@type': 'Person',
    name: siteMetadata.author,
    url: siteMetadata.siteUrl,
  }
  // Add mainEntityOfPage for better SEO
  jsonLd['mainEntityOfPage'] = {
    '@type': 'WebPage',
    '@id': `${siteMetadata.siteUrl}/${post.slug}`,
  }
  // Add keywords if available
  if (post.tags && post.tags.length > 0) {
    jsonLd['keywords'] = post.tags.join(', ')
    // Add articleSection based on primary tag
    jsonLd['articleSection'] = post.tags[0]
  }
  // Add wordCount if available from readingTime
  if (post.readingTime?.words) {
    jsonLd['wordCount'] = post.readingTime.words
  }
  // Ensure publisher is properly structured as Organization
  jsonLd['publisher'] = {
    '@type': 'Organization',
    name: siteMetadata.author,
    url: siteMetadata.siteUrl,
  }

  const Layout = layouts[post.layout || defaultLayout]

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Layout content={mainContent} authorDetails={authorDetails} next={next} prev={prev}>
        <MDXLayoutRenderer code={post.body.code} components={components} toc={post.toc} />
      </Layout>
    </>
  )
}
