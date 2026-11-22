import { redirect } from 'next/navigation'
import { allBlogs } from 'contentlayer/generated'

// The Writing index is one curated page now. The old paginated URLs
// (/blog/page/2 …) still resolve and send people to it.
const POSTS_PER_PAGE = 5

export const generateStaticParams = async () => {
  const totalPages = Math.ceil(allBlogs.length / POSTS_PER_PAGE)
  return Array.from({ length: totalPages }, (_, i) => ({ page: (i + 1).toString() }))
}

export const metadata = { robots: { index: false, follow: true } }

export default function Page() {
  redirect('/blog')
}
