'use client'

import Image from 'next/image'
import { CSSProperties, ReactNode } from 'react'
import posthog from '../lib/posthog-browser'
import Link from '@/components/Link'
import NewsletterForm from '@/components/NewsletterForm'
import { videosData } from '@/data/videosData'
import {
  STATUS_DOT,
  proof,
  caseStudies,
  alsoBuilt,
  roles,
  skills,
  products,
  featuredPostSlugs,
  portrait,
  portraitGlow,
  type CaseStudy,
} from '@/data/homeData'

const WRAP = 'mx-auto w-full max-w-wrap px-5 md:px-6'
const SECTION = 'pt-[72px] md:pt-[112px]'

const BTN_PRIMARY =
  'focus-ring inline-flex min-h-[48px] items-center justify-center rounded-full bg-forest px-[26px] text-[17px] font-medium text-cream shadow-[inset_0_1px_0_rgba(255,255,255,.1),0_1px_2px_rgba(20,32,27,.4),0_12px_22px_-12px_rgba(20,32,27,.6)] hover:bg-forest-hi hover:text-cream active:scale-[0.97] motion-safe:transition-transform'
const BTN_QUIET_SM =
  'focus-ring inline-flex min-h-[44px] items-center rounded-full border border-line-strong bg-mist-hi px-4 text-[15px] font-semibold text-green hover:border-ink hover:text-green-hover active:scale-[0.97] motion-safe:transition-transform'

const track = (cta_name: string, destination: string, section: string) => () =>
  posthog.capture('cta_clicked', { cta_name, destination, section })

const fmtDay = (d: string) =>
  new Date(d).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  })
const fmtMonth = (d: string) =>
  // en-US: "Sep 2026" (en-GB writes "Sept")
  new Date(d).toLocaleDateString('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' })

/* ── Hand marks. Caveat stands in for Ahmed's handwriting until it is traced. ── */

function Underline({ children }: { children: ReactNode }) {
  return (
    <span className="relative inline-block whitespace-nowrap">
      {children}
      <svg
        viewBox="0 0 240 14"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="hand-mark pointer-events-none absolute -bottom-[0.1em] -left-[2%] h-[0.2em] w-[104%] overflow-visible fill-none stroke-green [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:5]"
      >
        <path d="M3 8C42 3 96 3 142 5c34 1 62 0 95-3M18 12c48-4 110-4 176-3" />
      </svg>
    </span>
  )
}

function Ring({ children }: { children: ReactNode }) {
  return (
    <span className="relative ml-[0.18em] inline-block whitespace-nowrap">
      {children}
      <svg
        viewBox="0 0 200 60"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="hand-mark pointer-events-none absolute -left-[18px] -top-[9px] h-[calc(100%+18px)] w-[calc(100%+34px)] overflow-visible fill-none stroke-green [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:2.5]"
      >
        <path d="M16 34C10 14 58 4 108 5c50 1 86 10 83 28-3 17-52 23-99 22C48 54 6 48 13 27c3-9 16-15 30-18" />
      </svg>
    </span>
  )
}

function SectionHead({ title, sub }: { title: string; sub: string }) {
  return (
    <div className="mb-7 text-center md:mb-11">
      <h2 className="font-display text-[34px] font-semibold leading-[1.08] tracking-[-0.03em] text-ink md:text-[48px]">
        {title}
      </h2>
      <p className="mx-auto mt-3 max-w-[40ch] text-[18px] leading-[1.4] text-soft md:text-[21px]">
        {sub}
      </p>
    </div>
  )
}

/* ── Case-study tiles: flat forest stages with grain ── */

const TILE_SPAN = {
  big: 'md:col-span-4 md:min-h-[520px]',
  small: 'md:col-span-2 md:min-h-[520px]',
  half: 'md:col-span-3 md:min-h-[480px]',
}

function Tile({ study }: { study: CaseStudy }) {
  const { pic } = study
  return (
    <article
      className={`stage group relative flex flex-col overflow-hidden rounded-tile border border-cream/[0.06] bg-forest shadow-[0_30px_60px_-32px_rgba(20,32,27,.55)] ${study.href ? 'active:scale-[0.99] motion-safe:transition-transform' : ''} ${TILE_SPAN[study.size]}`}
    >
      {study.note && (
        <span
          aria-hidden="true"
          className={`pointer-events-none mx-[22px] mt-3.5 block -rotate-2 font-hand text-[25.6px] leading-[1.05] text-note md:absolute md:right-[34px] md:top-[34px] md:m-0 md:rotate-3 md:text-right ${
            study.size === 'half' ? 'md:max-w-[170px]' : 'md:max-w-[210px]'
          }`}
        >
          {study.note.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </span>
      )}

      <div className="px-[22px] pt-6 md:px-9 md:pt-[34px]">
        <span
          className="glass-pill status-dot inline-flex items-center gap-[7px] whitespace-nowrap rounded-full border border-cream/[0.16] bg-cream/[0.09] py-[5px] pl-2.5 pr-3 text-[13px] font-semibold leading-[1.2] tracking-[0.01em] text-cream"
          style={{ '--dot': STATUS_DOT[study.status] } as CSSProperties}
        >
          {study.statusLabel}
        </span>
        <h3 className="mt-3 font-display text-[26px] font-semibold tracking-[-0.02em] text-cream md:text-[30px]">
          {study.name}
        </h3>
        <p
          className={`mt-2 max-w-[38ch] text-cream-soft ${study.note && study.size === 'half' ? 'md:max-w-[26ch]' : ''}`}
        >
          {study.line}
        </p>
        {study.href && (
          <Link
            href={study.href}
            className="focus-ring inline-flex min-h-[44px] items-center font-medium text-cream underline decoration-cream/40 underline-offset-[5px] after:absolute after:inset-0 after:content-[''] hover:text-cream hover:decoration-cream"
          >
            {study.linkLabel ?? 'Read the case study'}
          </Link>
        )}
      </div>

      {pic.kind === 'screens' && (
        <div className="mt-auto flex h-[240px] justify-center overflow-hidden px-[22px] pt-6 md:h-[300px] md:px-9 md:pt-7">
          {pic.images.map((img, i) => (
            <Image
              key={img.src}
              src={img.src}
              alt={img.alt}
              width={img.width}
              height={img.height}
              sizes="200px"
              className={`screen w-[150px] self-start motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-out motion-safe:group-hover:-translate-y-1 md:w-[200px] ${
                i === 0 ? 'relative z-[2]' : '-ml-[26px] mt-8 md:-ml-[34px] md:mt-11'
              }`}
            />
          ))}
        </div>
      )}

      {pic.kind === 'icon' && (
        <div className="mt-auto flex h-[200px] items-center justify-center px-[22px] pb-7 pt-6 md:h-[300px]">
          <Image
            src={pic.src}
            alt={pic.alt}
            width={132}
            height={132}
            className="h-[132px] w-[132px] rounded-[30px] shadow-[0_20px_44px_-12px_rgba(8,14,11,.7)] motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-out motion-safe:group-hover:-translate-y-1"
          />
        </div>
      )}

      {pic.kind === 'wide' && (
        <div className="mt-auto flex h-[240px] justify-start overflow-hidden pl-[22px] pt-6 md:h-[300px] md:pl-9 md:pt-7">
          <Image
            src={pic.src}
            alt={pic.alt}
            width={pic.width}
            height={pic.height}
            sizes="900px"
            className="w-[560px] max-w-none self-start rounded-tl-2xl border border-cream/[0.12] motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-out motion-safe:group-hover:-translate-y-1 md:w-[900px]"
          />
        </div>
      )}
    </article>
  )
}

export default function Home({ posts }) {
  const videos = [...videosData].sort((a, b) => +new Date(b.publishedAt) - +new Date(a.publishedAt))
  const [latest, ...more] = videos
  const featured = featuredPostSlugs
    .map((slug) => posts.find((p) => p.slug === slug))
    .filter(Boolean)

  return (
    <>
      <div className={WRAP}>
        {/* ─── Hero ─────────────────────────────────────────────── */}
        <section className="relative pb-11 pt-8 text-center md:pb-16 md:pt-16">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-[calc(50%+208px)] top-[128px] hidden max-w-[210px] -rotate-[4deg] text-left font-hand text-[25.6px] leading-[1.05] text-green md:block"
          >
            <svg
              viewBox="0 0 64 40"
              className="absolute -left-[74px] top-[26px] h-10 w-16 overflow-visible fill-none stroke-current [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:2]"
            >
              <path d="M62 6C40 2 18 10 4 30" />
              <path d="M4 30l3-11M4 30l11-2" />
            </svg>
            I film what I build,
            <br />
            every Sunday.
          </span>

          <div
            className="halo mx-auto h-[188px] w-[188px] rounded-[50px] shadow-[0_0_0_1px_rgba(20,32,27,.14),0_0_0_8px_#F7F8F5,0_0_0_9px_rgba(20,32,27,.08),0_34px_64px_-22px_rgba(20,32,27,.45)] md:h-[304px] md:w-[304px] md:rounded-[76px]"
            style={{ '--halo': `url(${portraitGlow})` } as CSSProperties}
          >
            <Image
              src={portrait}
              alt="Portrait of Ahmed Mannai"
              fill
              priority
              sizes="(min-width: 768px) 304px, 188px"
              className="rounded-[inherit] object-cover"
            />
          </div>

          <p className="mt-[18px] text-[17px] font-medium text-soft md:mt-[34px] md:text-[21px]">
            Hi, I'm Ahmed Mannai.
          </p>
          <h1 className="mx-auto mt-2.5 max-w-[12ch] font-display text-[40px] font-semibold leading-[1.04] tracking-[-0.03em] text-ink md:text-[72px]">
            Product engineer and <Underline>founder.</Underline>
          </h1>
          <p className="mx-auto mt-3 max-w-[34ch] text-[19px] leading-[1.35] text-soft md:mt-[18px] md:text-[23px]">
            I build the app and the infrastructure behind it.
          </p>
          <div className="mt-6 flex flex-col items-stretch gap-1 md:mt-[30px] md:flex-row md:items-center md:justify-center md:gap-[22px]">
            <Link
              href="/book"
              className={BTN_PRIMARY}
              onClick={track('hero_book_call', '/book', 'hero')}
            >
              Book a 20-minute intro call
            </Link>
            <a
              href="#videos"
              className="focus-ring inline-flex min-h-[44px] items-center justify-center font-medium text-green hover:text-green-hover"
              onClick={track('hero_latest_video', '#videos', 'hero')}
            >
              Watch the latest video
            </a>
          </div>
        </section>

        {/* ─── Proof ────────────────────────────────────────────── */}
        <div className="grid grid-cols-1 gap-[18px] border-y border-line py-8 text-center md:grid-cols-3 md:gap-6 md:py-10">
          {proof.map((p) => (
            <div key={p.label}>
              <b className="block font-display text-[28px] font-semibold leading-[1.15] tracking-[-0.02em] text-ink md:text-[34px]">
                {p.value}
                {p.ring && <Ring>{p.ring}</Ring>}
              </b>
              <span className="text-base text-soft">{p.label}</span>
            </div>
          ))}
        </div>

        {/* ─── Work ─────────────────────────────────────────────── */}
        <section id="work" className={`${SECTION} scroll-mt-16`}>
          <SectionHead
            title="Things I built."
            sub="Each one with its real status and the full story, including what failed."
          />
          <div className="grid grid-cols-1 gap-3.5 md:grid-cols-6 md:gap-[18px]">
            {caseStudies.map((s) => (
              <Tile key={s.name} study={s} />
            ))}
          </div>
          <p className="mt-6 text-center text-base text-soft">
            Also built: {alsoBuilt}{' '}
            <Link
              href="/apps"
              className="focus-ring inline-block py-3 text-green hover:text-green-hover"
            >
              See all projects
            </Link>
          </p>
        </section>

        {/* ─── Experience ───────────────────────────────────────── */}
        <section id="experience" className={`${SECTION} scroll-mt-16`}>
          <SectionHead
            title="Where I've worked."
            sub="Building first versions, and keeping live systems standing."
          />
          <div className="mx-auto max-w-[880px]">
            {roles.map((r, i) => {
              const last = i === roles.length - 1
              return (
                <div key={r.title} className="grid grid-cols-[14px_1fr] gap-x-7">
                  <div className="relative">
                    {!last && (
                      <span
                        aria-hidden="true"
                        className="absolute bottom-0 left-[6px] top-5 w-0.5 bg-line"
                      />
                    )}
                    <i
                      aria-hidden="true"
                      className={`absolute left-0 top-[5px] h-3.5 w-3.5 rounded-full border-2 ${
                        r.now ? 'border-green bg-green' : 'border-[#B9C6BF] bg-mist'
                      }`}
                    />
                  </div>
                  <div className={last ? '' : 'pb-10'}>
                    <p className="text-[15px] text-soft">{r.when}</p>
                    <h3 className="mt-0.5 font-display text-2xl font-semibold tracking-[-0.01em] text-ink">
                      {r.title}
                    </h3>
                    <p className="text-soft">{r.org}</p>
                    <ul className="mt-2.5 max-w-[62ch]">
                      {r.outcomes.map((o) => (
                        <li
                          key={o}
                          className="relative mt-1.5 pl-[17px] before:absolute before:left-0 before:top-[0.72em] before:h-[5px] before:w-[5px] before:rounded-full before:bg-faint before:content-['']"
                        >
                          {o}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )
            })}

            <div className="mt-12 grid grid-cols-1 gap-5 border-t border-line pt-8 md:grid-cols-3 md:gap-6">
              {skills.map((g) => (
                <div key={g.heading}>
                  <h4 className="mb-2 text-[15px] font-semibold text-soft">{g.heading}</h4>
                  <ul>
                    {g.items.map((s) => (
                      <li key={s} className="mt-1 text-ink">
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── Products ─────────────────────────────────────────── */}
        <section id="products" className={`${SECTION} scroll-mt-16`}>
          <SectionHead title="Products." sub="Made by me. Yours to use today." />
          <div className="grid grid-cols-1 gap-[18px] md:grid-cols-3">
            {products.map((p) => (
              <div
                key={p.name}
                className="flex flex-col items-start rounded-card border border-ink/[0.08] bg-mist-hi p-6 shadow-[0_1px_2px_rgba(18,32,26,.04),0_14px_30px_-22px_rgba(18,32,26,.18)]"
              >
                <Image
                  src={p.icon}
                  alt=""
                  width={56}
                  height={56}
                  className="h-14 w-14 rounded-[14px] border border-line object-cover"
                />
                <h3 className="mt-4 font-display text-[22px] font-semibold text-ink">{p.name}</h3>
                <p className="mb-[18px] mt-1 flex-1 text-soft">{p.line}</p>
                {p.cta ? (
                  <Link
                    href={p.cta.href}
                    className={BTN_QUIET_SM}
                    onClick={track(`product_${p.name.toLowerCase()}`, p.cta.href, 'products')}
                  >
                    {p.cta.label}
                  </Link>
                ) : (
                  <span className="inline-flex min-h-[44px] items-center text-[15px] font-semibold text-soft">
                    Coming soon
                  </span>
                )}
              </div>
            ))}
          </div>
          <p className="mt-6 text-center text-base text-soft">
            Also free: cloud security scorecard, keyless CI/CD, Postgres backups and Flutter review
            kits.{' '}
            <Link
              href="/free"
              onClick={track('products_free_tools', '/free', 'products')}
              className="focus-ring inline-block py-3 text-green hover:text-green-hover"
            >
              Browse free tools
            </Link>
          </p>
        </section>

        {/* ─── Videos ───────────────────────────────────────────── */}
        <section id="videos" className={`${SECTION} scroll-mt-16`}>
          <SectionHead
            title="A new video every Sunday."
            sub="What I built that week, with the real numbers."
          />
          <div className="grid grid-cols-1 gap-7 md:grid-cols-[1.5fr_1fr]">
            <Link
              href={`https://www.youtube.com/watch?v=${latest.youtubeId}`}
              className="focus-ring group block rounded-card text-inherit"
              onClick={track('video_latest', latest.youtubeId, 'videos')}
            >
              <div
                className="halo rounded-card"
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
                  sizes="(min-width: 768px) 660px, 100vw"
                  className="aspect-video w-full rounded-card object-cover shadow-[0_24px_44px_-24px_rgba(18,32,26,.35)]"
                />
              </div>
              <b className="mt-3.5 block font-display text-[21px] font-semibold leading-[1.25] tracking-[-0.01em] text-ink group-hover:text-green">
                {latest.title}
              </b>
              <span className="text-[15px] text-soft">{fmtDay(latest.publishedAt)}</span>
            </Link>

            <div className="grid content-start gap-[18px]">
              {more.slice(0, 3).map((v) => (
                <Link
                  key={v.youtubeId}
                  href={`https://www.youtube.com/watch?v=${v.youtubeId}`}
                  className="focus-ring group grid grid-cols-[128px_1fr] items-center gap-4 rounded-thumb text-inherit md:grid-cols-[168px_1fr]"
                  onClick={track('video_more', v.youtubeId, 'videos')}
                >
                  <Image
                    src={`https://img.youtube.com/vi/${v.youtubeId}/mqdefault.jpg`}
                    alt=""
                    width={320}
                    height={180}
                    className="aspect-video w-full rounded-thumb object-cover shadow-[0_24px_44px_-24px_rgba(18,32,26,.35)]"
                  />
                  <div>
                    <b className="block font-display text-[17px] font-semibold leading-[1.25] tracking-[-0.01em] text-ink group-hover:text-green">
                      {v.title}
                    </b>
                    <span className="text-[15px] text-soft">{fmtMonth(v.publishedAt)}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ─── Writing ──────────────────────────────────────────── */}
        <section id="writing" className={`${SECTION} scroll-mt-16`}>
          <SectionHead title="Writing." sub="The things I had to learn the hard way." />
          <div className="mx-auto max-w-[880px]">
            {featured.map((p) => (
              <Link
                key={p.slug}
                href={`/blog/${p.slug}`}
                onClick={() =>
                  posthog.capture('featured_post_clicked', {
                    post_title: p.title,
                    section: 'writing',
                  })
                }
                className="focus-ring flex flex-col gap-1 border-t border-line py-[22px] font-display text-[19px] font-semibold leading-[1.3] tracking-[-0.01em] text-ink last:border-b hover:text-green md:flex-row md:items-baseline md:justify-between md:gap-6 md:text-[21px]"
              >
                {p.title}
                <span className="whitespace-nowrap font-sans text-[15px] font-normal tracking-normal text-soft">
                  {fmtMonth(p.date)}
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>

      {/* ─── Close: forest band ─────────────────────────────────── */}
      <section className="stage mt-[72px] bg-forest py-14 md:mt-[112px] md:py-20">
        <div className={`${WRAP} grid grid-cols-1 gap-11 md:grid-cols-2 md:gap-14`}>
          <div>
            <h2 className="font-display text-[30px] font-semibold leading-[1.1] tracking-[-0.02em] text-cream md:text-[36px]">
              One email each Sunday.
            </h2>
            <p className="mb-[22px] mt-2.5 max-w-[36ch] text-cream-soft">
              The new video and the numbers behind it.
            </p>
            <NewsletterForm tone="dark" section="home_close" />
          </div>
          <div>
            <h2 className="font-display text-[30px] font-semibold leading-[1.1] tracking-[-0.02em] text-cream md:text-[36px]">
              Or talk to me.
            </h2>
            <p className="mb-[22px] mt-2.5 max-w-[36ch] text-cream-soft">
              Building a product, or need an engineer who owns the app and the cloud? Twenty
              minutes.
            </p>
            <Link
              href="/book"
              className="focus-ring inline-flex min-h-[48px] items-center justify-center rounded-full bg-cream px-[26px] text-[17px] font-medium text-forest hover:bg-white hover:text-forest active:scale-[0.97] motion-safe:transition-transform"
              onClick={track('close_book_call', '/book', 'close')}
            >
              Book a 20-minute intro call
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
