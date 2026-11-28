import { ReactNode } from 'react'
import Image from 'next/image'
import { CoreContent } from 'pliny/utils/contentlayer'
import type { Blog, Authors } from 'contentlayer/generated'
import Comments from '@/components/Comments'
import Link from '@/components/Link'
import NewsletterForm from '@/components/NewsletterForm'
import ScrollTopAndComment from '@/components/ScrollTopAndComment'
import siteMetadata from '@/data/siteMetadata'
import { portrait } from '@/data/homeData'
import { slug as slugify } from 'github-slugger'
import { CARD, CloseBand, Crumb, WRAP, fmtDay } from '@/components/ui'

type TocItem = { value: string; url: string; depth: number }

interface PostRef {
  path: string
  slug: string
  title: string
}

interface LayoutProps {
  content: CoreContent<Blog>
  authorDetails: CoreContent<Authors>[]
  next?: PostRef
  prev?: PostRef
  children: ReactNode
}

/** One article layout for every post: a reading column with a quiet side rail. */
export default function PostLayout({ content, next, prev, children }: LayoutProps) {
  const { slug, date, lastmod, title, summary, tags } = content
  const minutes = Math.max(1, Math.round(content.readingTime?.minutes ?? 1))
  const updated = lastmod && lastmod.slice(0, 10) !== date.slice(0, 10) ? lastmod : null
  const toc = ((content.toc as unknown as TocItem[]) || []).filter((h) => h.depth === 2)

  return (
    <>
      <ScrollTopAndComment />
      <div className={WRAP}>
        <Crumb parent="Writing" href="/blog" here={title} />

        <article>
          <header className="max-w-[880px] pb-9 pt-7 md:pb-12 md:pt-10">
            <p className="text-[15px] tabular-nums text-soft">
              <time dateTime={date}>{fmtDay(date)}</time> · {minutes} min read
              {updated && <> · updated {fmtDay(updated)}</>}
            </p>
            <h1 className="mt-3 font-display text-[36px] font-semibold leading-[1.06] tracking-[-0.03em] text-ink [font-optical-sizing:auto] md:text-[56px]">
              {title}
            </h1>
            {summary && (
              <p className="mt-5 max-w-[58ch] text-[19px] leading-[1.45] text-soft md:text-[22px]">
                {summary}
              </p>
            )}
          </header>

          <div className="grid grid-cols-1 gap-x-16 border-t border-line pt-9 md:pt-12 lg:grid-cols-[minmax(0,720px)_minmax(0,1fr)]">
            <div className="prose prose-lg max-w-none">{children}</div>

            <aside className="mt-12 lg:mt-0">
              <div className="grid gap-8 lg:sticky lg:top-24">
                {toc.length >= 3 && (
                  <nav aria-label="On this page" className="hidden lg:block">
                    <h2 className="text-[15px] font-semibold text-soft">On this page</h2>
                    <ul className="mt-3 border-l border-line">
                      {toc.map((h) => (
                        <li key={h.url}>
                          <a
                            href={h.url}
                            className="focus-ring -ml-px block border-l border-transparent py-1.5 pl-4 text-[15px] leading-[1.35] text-soft transition-colors duration-150 ease-out hover:border-green hover:text-ink"
                          >
                            {h.value}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </nav>
                )}

                <div className={`${CARD} p-6`}>
                  <h2 className="font-display text-[21px] font-semibold tracking-[-0.01em] text-ink">
                    One email each Sunday.
                  </h2>
                  <p className="mb-4 mt-1.5 text-[15px] text-soft">
                    The new video and the numbers behind it.
                  </p>
                  <NewsletterForm section={`post_${slug}`} layout="stack" />
                </div>
              </div>
            </aside>
          </div>

          <footer className="mt-12 max-w-[720px] md:mt-16">
            {tags && tags.length > 0 && (
              <ul className="flex flex-wrap gap-2">
                {tags.map((t) => (
                  <li key={t}>
                    <Link
                      href={`/tags/${slugify(t)}`}
                      className="focus-ring inline-flex min-h-[44px] items-center rounded-full border border-line-strong bg-mist-hi px-4 text-[15px] font-medium text-ink transition-[transform,border-color,color] duration-150 ease-out [-webkit-tap-highlight-color:transparent] hover:border-ink motion-safe:active:scale-[0.97]"
                    >
                      {t}
                    </Link>
                  </li>
                ))}
              </ul>
            )}

            <div className={`${CARD} mt-8 flex items-center gap-5 p-5 md:p-6`}>
              <Image
                src={portrait}
                alt=""
                width={72}
                height={72}
                className="h-[72px] w-[72px] shrink-0 rounded-[22px] object-cover ring-1 ring-ink/[0.08]"
              />
              <div>
                <p className="font-display text-[19px] font-semibold tracking-[-0.01em] text-ink">
                  Written by Ahmed Mannai
                </p>
                <p className="mt-0.5 text-[15px] text-soft">
                  Product engineer and founder. I build the app and the infrastructure behind it.{' '}
                  <Link
                    href="/about"
                    className="focus-ring font-medium text-green underline decoration-green/35 underline-offset-[4px] transition-[color,text-decoration-color] duration-150 ease-out hover:text-green-hover hover:decoration-green"
                  >
                    More about me
                  </Link>
                </p>
              </div>
            </div>

            {siteMetadata.comments && (
              <div id="comment" className="mt-10">
                <Comments slug={slug} />
              </div>
            )}
          </footer>
        </article>

        {(prev?.path || next?.path) && (
          <nav
            aria-label="More writing"
            className="mt-12 grid grid-cols-1 gap-3.5 sm:grid-cols-2 md:mt-16"
          >
            {prev?.path ? (
              <Link
                href={`/${prev.path}`}
                className="focus-ring group rounded-card border border-line-strong bg-mist-hi px-6 py-5 shadow-[inset_0_1px_0_rgba(255,255,255,.75),0_1px_2px_rgba(18,32,26,.04)] transition-[transform,border-color] duration-150 ease-out [-webkit-tap-highlight-color:transparent] hover:border-ink motion-safe:active:scale-[0.99]"
              >
                <small className="block text-[15px] text-soft">← Older</small>
                <b className="font-display text-[19px] font-semibold leading-[1.25] text-ink transition-colors duration-150 ease-out group-hover:text-green">
                  {prev.title}
                </b>
              </Link>
            ) : (
              <span />
            )}
            {next?.path && (
              <Link
                href={`/${next.path}`}
                className="focus-ring group rounded-card border border-line-strong bg-mist-hi px-6 py-5 shadow-[inset_0_1px_0_rgba(255,255,255,.75),0_1px_2px_rgba(18,32,26,.04)] transition-[transform,border-color] duration-150 ease-out [-webkit-tap-highlight-color:transparent] hover:border-ink motion-safe:active:scale-[0.99] sm:text-right"
              >
                <small className="block text-[15px] text-soft">Newer →</small>
                <b className="font-display text-[19px] font-semibold leading-[1.25] text-ink transition-colors duration-150 ease-out group-hover:text-green">
                  {next.title}
                </b>
              </Link>
            )}
          </nav>
        )}
      </div>
      <CloseBand section="post" />
    </>
  )
}
