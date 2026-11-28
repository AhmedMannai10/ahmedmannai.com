import Image from 'next/image'
import { CSSProperties } from 'react'
import { ArrowUpRight } from '@/components/Icons'
import Link from '@/components/Link'
import { genPageMetadata } from 'app/seo'
import siteMetadata from '@/data/siteMetadata'
import { videosData } from '@/data/videosData'
import { BTN_QUIET, CloseBand, PageHead, SECTION, WRAP, H2, fmtDay } from '@/components/ui'

export const metadata = genPageMetadata({
  title: 'Videos',
  description:
    'A new video every Sunday: what Ahmed Mannai built that week, with the real numbers.',
})

const watch = (id: string) => `https://www.youtube.com/watch?v=${id}`

export default function Videos() {
  const videos = [...videosData].sort((a, b) => +new Date(b.publishedAt) - +new Date(a.publishedAt))
  const [latest, ...rest] = videos

  return (
    <>
      <div className={WRAP}>
        <PageHead
          title="A new video every Sunday."
          sub="What I built that week, with the real numbers. They open on YouTube."
        >
          <Link
            href={siteMetadata.youtube ?? 'https://youtube.com/@ahmed-mannai'}
            className={`${BTN_QUIET} group mt-6 gap-1.5`}
          >
            <span>Subscribe on YouTube</span>
            <ArrowUpRight
              size={14}
              className="transition-transform duration-150 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </PageHead>

        {/* ─── Latest ───────────────────────────────────────────── */}
        <Link
          href={watch(latest.youtubeId)}
          className="focus-ring group grid grid-cols-1 items-center gap-x-12 gap-y-5 rounded-card text-inherit transition-transform duration-150 ease-out [-webkit-tap-highlight-color:transparent] motion-safe:active:scale-[0.99] md:grid-cols-[1.5fr_1fr]"
        >
          <div
            className="halo relative rounded-card"
            style={
              {
                '--halo': `url(https://img.youtube.com/vi/${latest.youtubeId}/mqdefault.jpg)`,
                '--halo-inset': '22% 5% -10% 5%',
                '--halo-opacity': '0.6',
              } as CSSProperties
            }
          >
            <Image
              src={`https://img.youtube.com/vi/${latest.youtubeId}/maxresdefault.jpg`}
              alt=""
              width={1280}
              height={720}
              priority
              sizes="(min-width: 768px) 680px, 100vw"
              className="aspect-video w-full rounded-card object-cover shadow-[0_24px_44px_-24px_rgba(18,32,26,.35)] ring-1 ring-inset ring-ink/[0.08]"
            />
            <span
              aria-hidden="true"
              className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-forest/90 px-4 py-2 text-[14px] font-medium text-cream ring-1 ring-cream/[0.14] backdrop-blur-md transition-[transform,background-color] duration-150 ease-out group-hover:bg-forest motion-safe:group-hover:scale-[1.03]"
            >
              <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
                <path d="M2.5 1.5v9l8-4.5-8-4.5z" />
              </svg>
              Watch
            </span>
          </div>
          <div>
            <p className="text-[15px] text-soft">Latest, {fmtDay(latest.publishedAt)}</p>
            <h2 className="mt-2 font-display text-[28px] font-semibold leading-[1.12] tracking-[-0.025em] text-ink transition-colors duration-150 ease-out group-hover:text-green md:text-[36px]">
              {latest.title}
            </h2>
            <p className="mt-3 max-w-[44ch] text-body">{latest.description}</p>
            <span className="mt-4 inline-flex min-h-[44px] items-center gap-1.5 font-medium text-green underline decoration-green/35 underline-offset-[5px] transition-[color,text-decoration-color] duration-150 ease-out group-hover:text-green-hover group-hover:decoration-green">
              <span>Watch on YouTube</span>
              <ArrowUpRight
                size={14}
                className="transition-transform duration-150 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </span>
          </div>
        </Link>

        {/* ─── Earlier ──────────────────────────────────────────── */}
        <section className={SECTION}>
          <h2 className={H2}>Earlier videos</h2>
          <div className="mt-8 grid grid-cols-1 gap-x-7 gap-y-10 sm:grid-cols-2">
            {rest.map((v) => (
              <Link
                key={v.youtubeId}
                href={watch(v.youtubeId)}
                className="focus-ring group block rounded-card text-inherit transition-transform duration-150 ease-out [-webkit-tap-highlight-color:transparent] motion-safe:active:scale-[0.99]"
              >
                <Image
                  src={`https://img.youtube.com/vi/${v.youtubeId}/maxresdefault.jpg`}
                  alt=""
                  width={1280}
                  height={720}
                  sizes="(min-width: 640px) 550px, 100vw"
                  className="aspect-video w-full rounded-card object-cover shadow-[0_24px_44px_-24px_rgba(18,32,26,.35)] ring-1 ring-inset ring-ink/[0.08]"
                />
                <h3 className="mt-3.5 font-display text-[21px] font-semibold leading-[1.25] tracking-[-0.01em] text-ink transition-colors duration-150 ease-out group-hover:text-green">
                  {v.title}
                </h3>
                <p className="mt-1 text-[15px] text-soft">{fmtDay(v.publishedAt)}</p>
                <p className="mt-2 max-w-[52ch] text-body">{v.description}</p>
              </Link>
            ))}
          </div>
        </section>
      </div>
      <CloseBand section="videos" />
    </>
  )
}
