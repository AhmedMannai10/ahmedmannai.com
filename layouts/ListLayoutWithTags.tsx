import { slug } from 'github-slugger'
import { CoreContent } from 'pliny/utils/contentlayer'
import type { Blog } from 'contentlayer/generated'
import Link from '@/components/Link'
import tagData from 'app/tag-data.json'
import { hiddenFromWritingIndex } from '@/data/workData'
import { CloseBand, PageHead, TEXT_LINK, WRAP, fmtMonth } from '@/components/ui'

interface ListLayoutProps {
  posts: CoreContent<Blog>[]
  title: string
  description?: string
  /** Slug of the tag being viewed, when this is a `/tags/…` page. */
  activeTag?: string
  // Kept so older callers compile; the index is one curated page now.
  initialDisplayPosts?: CoreContent<Blog>[]
  pagination?: unknown
  eyebrow?: string
}

const TOPICS_SHOWN = 8

const CHIP =
  'focus-ring inline-flex min-h-[44px] items-center whitespace-nowrap rounded-full border px-4 text-[15px] font-medium transition-[transform,border-color,background-color,color] duration-150 ease-out [-webkit-tap-highlight-color:transparent] motion-safe:active:scale-[0.97]'
const CHIP_IDLE = 'border-line-strong bg-mist-hi text-ink hover:border-ink'
const CHIP_ON = 'border-forest bg-forest text-cream hover:text-cream'

export default function ListLayout({ posts, title, description, activeTag }: ListLayoutProps) {
  // The main index is curated: older beginner posts keep their URLs and their
  // topic pages, but they are not listed here.
  const shown = activeTag
    ? posts
    : posts.filter((p) => !p.draft && !hiddenFromWritingIndex.includes(p.slug))

  // Topics offered: on the index, the ones the listed posts carry, most used
  // first; on a topic page, the busiest topics overall.
  const allCounts = tagData as Record<string, number>
  const listedCounts: Record<string, number> = {}
  for (const p of shown) for (const t of p.tags || []) listedCounts[t] = (listedCounts[t] || 0) + 1
  const counts = activeTag ? allCounts : listedCounts
  const seen = new Set<string>()
  const topics = Object.keys(counts)
    .sort((a, b) => counts[b] - counts[a] || a.localeCompare(b))
    .filter((t) => !seen.has(slug(t)) && seen.add(slug(t)))
    .slice(0, TOPICS_SHOWN)

  return (
    <>
      <div className={WRAP}>
        <PageHead
          title={activeTag ? title : 'Writing.'}
          sub={description ?? 'The things I had to learn the hard way.'}
        />

        <nav
          aria-label="Topics"
          className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 md:mx-0 md:flex-wrap md:px-0"
        >
          <Link href="/blog" className={`${CHIP} ${activeTag ? CHIP_IDLE : CHIP_ON}`}>
            All
          </Link>
          {topics.map((t) => (
            <Link
              key={t}
              href={`/tags/${slug(t)}`}
              className={`${CHIP} ${activeTag === slug(t) ? CHIP_ON : CHIP_IDLE}`}
            >
              {t}
            </Link>
          ))}
          <Link
            href="/tags"
            className={`${CHIP} border-transparent text-green hover:text-green-hover`}
          >
            All topics
          </Link>
        </nav>

        <ul className="mt-8 max-w-[880px] border-t border-line md:mt-10">
          {shown.length === 0 && <li className="py-8 text-soft">Nothing here yet.</li>}
          {shown.map((post) => {
            const minutes = Math.max(1, Math.round(post.readingTime?.minutes ?? 1))
            return (
              <li key={post.path} className="border-b border-line">
                <Link
                  href={`/${post.path}`}
                  className="focus-ring group -mx-3 block rounded-xl px-3 py-7 transition-colors duration-150 ease-out hover:bg-ink/[0.03] md:py-8"
                >
                  <p className="text-[15px] tabular-nums text-soft">
                    <time dateTime={post.date}>{fmtMonth(post.date)}</time> · {minutes} min read
                  </p>
                  <h2 className="mt-1.5 max-w-[30ch] font-display text-[24px] font-semibold leading-[1.18] tracking-[-0.02em] text-ink transition-colors duration-150 ease-out group-hover:text-green md:text-[30px]">
                    {post.title}
                  </h2>
                  {post.summary && (
                    <p className="mt-2.5 line-clamp-3 max-w-[62ch] text-body">{post.summary}</p>
                  )}
                </Link>
              </li>
            )
          })}
        </ul>

        {activeTag && (
          <Link href="/blog" className={`${TEXT_LINK} mt-7`}>
            ← Back to all writing
          </Link>
        )}
      </div>
      <CloseBand section="writing" />
    </>
  )
}
