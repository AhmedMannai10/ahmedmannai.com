'use client'

import Image from 'next/image'
import { CSSProperties, ReactNode } from 'react'
import posthog from '../lib/posthog-browser'
import { ArrowRight, ArrowUpRight } from '@/components/Icons'
import Link from '@/components/Link'
import NewsletterForm from '@/components/NewsletterForm'
import TeardownBanner from '@/components/free/TeardownBanner'
import { freeResources } from '@/data/freeData'
import siteMetadata from '@/data/siteMetadata'
import { videosData } from '@/data/videosData'
import {
  STATUS_DOT,
  proof,
  services,
  caseStudies,
  alsoBuilt,
  featuredFreeSlugs,
  trackRecord,
  featuredPostSlugs,
  portrait,
  portraitGlow,
  type CaseStudy,
} from '@/data/homeData'

const WRAP = 'mx-auto w-full max-w-wrap px-5 md:px-6'
const SECTION = 'pt-[72px] md:pt-[104px]'

const BTN_PRIMARY =
  'focus-ring inline-flex min-h-[48px] items-center justify-center rounded-full bg-forest px-[26px] text-[17px] font-medium text-cream shadow-[inset_0_1px_0_rgba(255,255,255,.1),0_1px_2px_rgba(20,32,27,.4),0_12px_22px_-12px_rgba(20,32,27,.6)] transition-[transform,background-color,color,box-shadow] duration-150 ease-out [-webkit-tap-highlight-color:transparent] hover:bg-forest-hi hover:text-cream motion-safe:active:scale-[0.97]'
const BTN_QUIET_SM =
  'focus-ring inline-flex min-h-[44px] items-center rounded-full border border-line-strong bg-mist-hi px-4 text-[15px] font-semibold text-green transition-[transform,border-color,color,background-color] duration-150 ease-out [-webkit-tap-highlight-color:transparent] hover:border-ink hover:text-green-hover motion-safe:active:scale-[0.97]'
const BTN_CREAM =
  'focus-ring-dark inline-flex min-h-[48px] items-center justify-center rounded-full bg-cream px-[26px] text-[17px] font-medium text-forest shadow-[0_12px_28px_-14px_rgba(8,14,11,.7)] transition-[transform,background-color,color,box-shadow] duration-150 ease-out [-webkit-tap-highlight-color:transparent] hover:bg-white hover:text-forest motion-safe:active:scale-[0.97]'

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
  new Date(d).toLocaleDateString('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' })

/* ── Hand marks. Caveat stands in for Ahmed's handwriting until it is traced. ── */

function Underline({ children, tone = 'green' }: { children: ReactNode; tone?: 'green' | 'note' }) {
  return (
    <span className="relative inline-block whitespace-nowrap">
      {children}
      <svg
        viewBox="0 0 240 14"
        preserveAspectRatio="none"
        aria-hidden="true"
        className={`hand-mark pointer-events-none absolute -bottom-[0.07em] -left-[2%] h-[0.2em] w-[104%] overflow-visible fill-none [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:3.5] md:[stroke-width:4.5] ${
          tone === 'note' ? 'stroke-note' : 'stroke-green'
        }`}
      >
        <path d="M3 8C42 3 96 3 142 5c34 1 62 0 95-3M18 12c48-4 110-4 176-3" />
      </svg>
    </span>
  )
}

function Ring({ children, tone = 'green' }: { children: ReactNode; tone?: 'green' | 'note' }) {
  return (
    <span className="relative ml-[0.52em] inline-block whitespace-nowrap px-[3px]">
      {children}
      <svg
        viewBox="0 0 200 60"
        preserveAspectRatio="none"
        aria-hidden="true"
        className={`hand-mark pointer-events-none absolute -inset-y-[8px] -left-[22px] -right-[14px] h-[calc(100%+16px)] w-[calc(100%+36px)] overflow-visible fill-none [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:2.2] md:[stroke-width:2.4] ${
          tone === 'note' ? 'stroke-note' : 'stroke-green'
        }`}
      >
        <path d="M16 34C10 14 58 4 108 5c50 1 86 10 83 28-3 17-52 23-99 22C48 54 6 48 13 27c3-9 16-15 30-18" />
      </svg>
    </span>
  )
}

function SectionHead({ title, sub, action }: { title: string; sub?: string; action?: ReactNode }) {
  return (
    <div className="mb-7 flex flex-col gap-3 md:mb-10 md:flex-row md:items-end md:justify-between">
      <div>
        <h2 className="font-display text-[32px] font-semibold leading-[1.06] tracking-[-0.03em] text-ink md:text-[44px]">
          {title}
        </h2>
        {sub && (
          <p className="mt-2 max-w-[42ch] text-[18px] leading-[1.4] text-soft md:text-[19px]">
            {sub}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  )
}

/* ── Case-study & product tiles: flat forest stages with grain ── */

const TILE_SPAN = {
  big: 'md:col-span-4 md:min-h-[500px]',
  small: 'md:col-span-2 md:min-h-[500px]',
  half: 'md:col-span-3 md:min-h-[440px]',
}

function Tile({ study }: { study: CaseStudy }) {
  const { pic } = study
  const isExternal = Boolean(study.href?.startsWith('http'))
  return (
    <article
      className={`stage group relative flex flex-col overflow-hidden rounded-tile border border-cream/[0.08] bg-forest shadow-[inset_0_1px_0_rgba(255,255,255,.08),0_30px_60px_-32px_rgba(20,32,27,.55)] transition-[transform,border-color] duration-150 ease-out hover:border-cream/[0.16] ${
        study.href
          ? '[-webkit-tap-highlight-color:transparent] motion-safe:active:scale-[0.99]'
          : ''
      } ${TILE_SPAN[study.size]}`}
    >
      {study.note && (
        <span
          aria-hidden="true"
          className="pointer-events-none mx-[22px] mt-4 block -rotate-2 font-hand text-[24px] leading-[1.05] text-note md:absolute md:right-[30px] md:top-[30px] md:m-0 md:rotate-3 md:text-right"
        >
          {study.note.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </span>
      )}

      <div className="px-[22px] pt-6 md:px-9 md:pt-[32px]">
        <span
          className="glass-pill status-dot inline-flex items-center gap-[7px] whitespace-nowrap rounded-full border border-cream/[0.16] bg-cream/[0.09] py-[5px] pl-2.5 pr-3 text-[13px] font-semibold leading-[1.2] tracking-[0.01em] text-cream"
          style={{ '--dot': STATUS_DOT[study.status] } as CSSProperties}
        >
          {study.statusLabel}
        </span>
        <h3 className="mt-3 font-display text-[26px] font-semibold tracking-[-0.02em] text-cream md:text-[30px]">
          {study.name}
        </h3>
        <p className="mt-1.5 max-w-[34ch] text-cream-soft">{study.line}</p>
        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2">
          {study.href && (
            <Link
              href={study.href}
              onClick={track(`work_${study.name.toLowerCase()}`, study.href, 'work')}
              className="focus-ring-dark inline-flex min-h-[44px] items-center gap-1.5 font-medium text-cream underline decoration-cream/40 underline-offset-[5px] transition-[color,text-decoration-color] duration-150 ease-out after:absolute after:inset-0 after:content-[''] hover:text-cream hover:decoration-cream"
            >
              <span>{study.linkLabel ?? 'Case study'}</span>
              {isExternal ? (
                <ArrowUpRight
                  size={15}
                  className="transition-transform duration-150 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              ) : (
                <ArrowRight
                  size={15}
                  className="transition-transform duration-150 ease-out group-hover:translate-x-0.5"
                />
              )}
            </Link>
          )}
          {study.secondaryHref && study.secondaryLabel && (
            <Link
              href={study.secondaryHref}
              onClick={track(
                `work_${study.name.toLowerCase()}_secondary`,
                study.secondaryHref,
                'work'
              )}
              className="focus-ring-dark relative z-10 inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-cream/[0.2] bg-cream/[0.08] px-4 text-[15px] font-medium text-cream transition-[transform,border-color,background-color,color] duration-150 ease-out [-webkit-tap-highlight-color:transparent] hover:border-cream/50 hover:bg-cream/[0.14] hover:text-cream motion-safe:active:scale-[0.97]"
            >
              <span>{study.secondaryLabel}</span>
              <ArrowUpRight size={14} />
            </Link>
          )}
        </div>
      </div>

      {pic.kind === 'screens' && (
        <div className="mt-auto flex h-[240px] justify-center overflow-hidden px-[22px] pt-5 md:h-[290px] md:px-9 md:pt-6">
          {pic.images.map((img, i) => (
            <Image
              key={img.src}
              src={img.src}
              alt={img.alt}
              width={img.width}
              height={img.height}
              sizes="200px"
              className={`screen w-[150px] self-start motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-out md:w-[200px] ${
                i === 0
                  ? 'relative z-[2] motion-safe:group-hover:-translate-y-1.5'
                  : '-ml-[26px] mt-8 motion-safe:group-hover:-translate-y-0.5 md:-ml-[34px] md:mt-11'
              }`}
            />
          ))}
        </div>
      )}

      {pic.kind === 'kit' && (
        <div className="mt-auto px-[22px] pb-7 pt-5 md:px-8 md:pb-8">
          <div className="rounded-[20px] border border-cream/[0.12] bg-forest-deep/65 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,.06)] transition-[transform,border-color] duration-200 ease-out group-hover:border-cream/[0.2] motion-safe:group-hover:-translate-y-0.5">
            <div className="flex items-center justify-between gap-3 border-b border-cream/[0.1] pb-4">
              <div className="flex items-center gap-3">
                <Image
                  src={pic.icon}
                  alt={pic.alt}
                  width={44}
                  height={44}
                  className="h-11 w-11 rounded-[12px] border border-cream/[0.14] object-cover"
                />
                <div>
                  <p className="font-display text-[17px] font-semibold leading-[1.2] text-cream">
                    Flutter Kit
                  </p>
                  <p className="mt-0.5 text-[13px] font-medium text-cream/75">{pic.stack}</p>
                </div>
              </div>
            </div>
            <ul className="mt-4 space-y-2.5">
              {pic.modules.map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-[15px] text-cream/85">
                  <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-note" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {pic.kind === 'icon' && (
        <div className="mt-auto px-[22px] pb-7 pt-5 md:px-9 md:pb-8">
          <div className="flex min-h-[212px] flex-col items-center justify-center gap-5 rounded-[20px] border border-cream/[0.12] bg-forest-deep/65 px-5 py-6 shadow-[inset_0_1px_0_rgba(255,255,255,.06)] transition-[transform,border-color] duration-200 ease-out group-hover:border-cream/[0.2] motion-safe:group-hover:-translate-y-0.5">
            <div className="relative">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 rounded-full bg-[#D93860]/20 blur-xl"
              />
              <Image
                src={pic.src}
                alt={pic.alt}
                width={104}
                height={104}
                className="relative h-[104px] w-[104px] rounded-[24px] shadow-[0_20px_44px_-12px_rgba(8,14,11,.75)] ring-1 ring-white/15"
              />
            </div>
            <div className="flex flex-wrap justify-center gap-2 text-[13px] font-medium text-cream/80">
              <span className="rounded-full border border-cream/[0.14] bg-cream/[0.06] px-3 py-1">
                AI discovery
              </span>
              <span className="rounded-full border border-cream/[0.14] bg-cream/[0.06] px-3 py-1">
                Local brands
              </span>
            </div>
          </div>
        </div>
      )}

      {pic.kind === 'system' && (
        <div className="mt-auto px-[22px] pb-7 pt-5 md:px-9 md:pb-8">
          <div className="min-h-[212px] rounded-[20px] border border-cream/[0.12] bg-forest-deep/65 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,.06)] transition-[transform,border-color] duration-200 ease-out group-hover:border-cream/[0.2] motion-safe:group-hover:-translate-y-0.5">
            <div className="flex items-center justify-between gap-2 border-b border-cream/[0.1] pb-3 text-[14px] text-cream/75">
              <span className="inline-flex items-center gap-2">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-status-live" />
                Live modules
              </span>
              <span className="font-medium text-cream">{pic.stack}</span>
            </div>
            <div className="mt-3.5 grid grid-cols-2 gap-2.5">
              {pic.modules.map((m) => (
                <div
                  key={m.label}
                  className="rounded-[12px] border border-cream/[0.09] bg-cream/[0.045] px-3 py-2.5"
                >
                  <p className="font-display text-[15px] font-semibold text-cream">{m.label}</p>
                  <p className="mt-0.5 text-[13px] text-cream/75">{m.detail}</p>
                </div>
              ))}
            </div>
          </div>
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
  const featuredTools = featuredFreeSlugs
    .map((slug) => freeResources.find((r) => r.slug === slug))
    .filter((r): r is (typeof freeResources)[number] => Boolean(r))

  return (
    <>
      <div className={WRAP}>
        {/* ─── Hero (Original Mist halo design, refined craft) ──── */}
        <section className="relative pb-10 pt-8 text-center md:pb-12 md:pt-12">
          <span
            aria-hidden="true"
            style={{ '--hero-delay': '140ms', '--hero-dur': '360ms' } as CSSProperties}
            className="hero-fade pointer-events-none absolute left-[calc(50%+204px)] top-[106px] hidden max-w-[205px] -rotate-[4deg] text-left font-hand text-[25px] leading-[1.06] text-green lg:block"
          >
            <svg
              viewBox="0 0 64 40"
              className="absolute -left-[56px] top-[28px] h-9 w-[52px] overflow-visible fill-none stroke-current [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:2]"
            >
              <path d="M62 6C40 2 18 10 4 30" />
              <path d="M4 30l3-11M4 30l11-2" />
            </svg>
            I film what I build,
            <br />
            every Sunday.
          </span>

          <div
            className="halo mx-auto h-[188px] w-[188px] rounded-[48px] shadow-[0_0_0_1px_rgba(20,32,27,.14),0_0_0_8px_#F7F8F5,0_0_0_9px_rgba(20,32,27,.08),0_34px_64px_-22px_rgba(20,32,27,.45)] after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:ring-1 after:ring-inset after:ring-ink/[0.07] md:h-[264px] md:w-[264px] md:rounded-[66px]"
            style={{ '--halo': `url(${portraitGlow})` } as CSSProperties}
          >
            <Image
              src={portrait}
              alt="Portrait of Ahmed Mannai"
              fill
              priority
              sizes="(min-width: 768px) 264px, 188px"
              className="rounded-[inherit] object-cover"
            />
          </div>

          <p
            style={
              { '--hero-y': '8px', '--hero-delay': '55ms', '--hero-dur': '380ms' } as CSSProperties
            }
            className="hero-rise mt-6 text-[17px] font-medium text-soft md:mt-8 md:text-[19px]"
          >
            Hi, I&rsquo;m Ahmed Mannai.
          </p>
          <h1
            style={
              { '--hero-y': '10px', '--hero-delay': '0ms', '--hero-dur': '420ms' } as CSSProperties
            }
            className="hero-rise mx-auto mt-2 max-w-[13ch] font-display text-[clamp(2.5rem,5.2vw,4.25rem)] font-semibold leading-[1.04] tracking-[-0.03em] text-ink [font-optical-sizing:auto]"
          >
            Product engineer and <Underline>founder</Underline>.
          </h1>
          <p
            style={
              { '--hero-y': '8px', '--hero-delay': '55ms', '--hero-dur': '380ms' } as CSSProperties
            }
            className="hero-rise mx-auto mt-3 max-w-[34ch] text-[19px] leading-[1.38] text-body md:mt-4 md:max-w-[46ch] md:text-[22px]"
          >
            I build the app and the infrastructure behind it.
          </p>
          <div
            style={
              { '--hero-y': '6px', '--hero-delay': '95ms', '--hero-dur': '360ms' } as CSSProperties
            }
            className="hero-rise mt-6 flex flex-col items-stretch gap-2.5 sm:flex-row sm:items-center sm:justify-center sm:gap-6 md:mt-7"
          >
            <Link
              href="/book"
              className={BTN_PRIMARY}
              onClick={track('hero_book_call', '/book', 'hero')}
            >
              Book a 20-minute intro call
            </Link>
            <a
              href="#videos"
              className="focus-ring inline-flex min-h-[44px] items-center justify-center gap-2 font-medium text-green underline decoration-green/35 underline-offset-[5px] transition-[transform,color,text-decoration-color] duration-150 ease-out [-webkit-tap-highlight-color:transparent] hover:text-green-hover hover:decoration-green motion-safe:active:scale-[0.98]"
              onClick={track('hero_latest_video', '#videos', 'hero')}
            >
              <svg
                width="10"
                height="10"
                viewBox="0 0 12 12"
                fill="currentColor"
                aria-hidden="true"
                className="shrink-0"
              >
                <path d="M2.5 1.5v9l8-4.5-8-4.5z" />
              </svg>
              Watch the latest video
            </a>
          </div>
        </section>

        {/* ─── Proof ────────────────────────────────────────────── */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-6 border-y border-line py-8 text-center md:grid-cols-[1.35fr_1fr_1fr_0.9fr] md:gap-8 md:py-10">
          {proof.map((p) => (
            <div key={p.label}>
              <b className="block font-display text-[22px] font-semibold tabular-nums leading-[1.15] tracking-[-0.02em] text-ink sm:text-[25px] lg:text-[28px]">
                {p.value}
                {p.ring && <Ring>{p.ring}</Ring>}
              </b>
              <span className="mt-1 block text-[15px] text-soft">{p.label}</span>
            </div>
          ))}
        </div>
        {/* ─── Services / Work With Me (Crisp & Scannable) ───────── */}
        <section id="services" className={`${SECTION} scroll-mt-20`}>
          <SectionHead title="Work with me." sub="Pick the starting point that fits." />

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            {services.map((s) =>
              s.featured ? (
                <article
                  key={s.id}
                  className="stage relative flex flex-col overflow-hidden rounded-card border border-cream/[0.08] bg-forest p-6 shadow-[inset_0_1px_0_rgba(255,255,255,.08),0_28px_56px_-28px_rgba(20,32,27,.62)] md:p-7"
                >
                  {s.note && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-5 top-5 rotate-3 text-right font-hand text-[21px] leading-[1.05] text-note"
                    >
                      {s.note.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </span>
                  )}
                  <p className="pr-20 text-[15px] font-medium text-cream-soft">{s.audience}</p>
                  <h3 className="mt-2 pr-20 font-display text-[26px] font-semibold leading-[1.12] tracking-[-0.02em] text-cream">
                    {s.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-[16px] leading-[1.5] text-cream-soft">
                    {s.summary}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {s.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-cream/[0.15] bg-cream/[0.07] px-3 py-1 text-[13px] font-medium text-cream"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <a
                    href={s.ctaHref}
                    onClick={track(`service_${s.id}`, s.ctaHref, 'services')}
                    className="focus-ring-dark group mt-6 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-cream px-[26px] text-[16px] font-medium text-forest shadow-[0_12px_28px_-14px_rgba(8,14,11,.7)] transition-[transform,background-color,color,box-shadow] duration-150 ease-out [-webkit-tap-highlight-color:transparent] hover:bg-white hover:text-forest motion-safe:active:scale-[0.97]"
                  >
                    <span>{s.ctaLabel}</span>
                    <ArrowRight
                      size={15}
                      className="transition-transform duration-150 ease-out group-hover:translate-x-0.5"
                    />
                  </a>
                </article>
              ) : (
                <article
                  key={s.id}
                  className="flex flex-col rounded-card border border-ink/[0.09] bg-mist-hi p-6 shadow-[inset_0_1px_0_rgba(255,255,255,.75),0_1px_2px_rgba(18,32,26,.04),0_16px_32px_-24px_rgba(18,32,26,.18)] transition-colors duration-150 ease-out hover:border-ink/[0.18] md:p-7"
                >
                  <p className="text-[15px] font-medium text-green">{s.audience}</p>
                  <h3 className="mt-2 font-display text-[26px] font-semibold leading-[1.12] tracking-[-0.02em] text-ink">
                    {s.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-[16px] leading-[1.5] text-body">{s.summary}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {s.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-line bg-mist px-3 py-1 text-[13px] font-medium text-ink"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={s.ctaHref}
                    onClick={track(`service_${s.id}`, s.ctaHref, 'services')}
                    className="focus-ring group mt-6 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-line-strong bg-mist/65 px-5 text-[16px] font-semibold text-green transition-[transform,border-color,color,background-color] duration-150 ease-out [-webkit-tap-highlight-color:transparent] hover:border-ink/60 hover:bg-mist hover:text-green-hover motion-safe:active:scale-[0.97]"
                  >
                    <span>{s.ctaLabel}</span>
                    <ArrowRight
                      size={15}
                      className="transition-transform duration-150 ease-out group-hover:translate-x-0.5"
                    />
                  </Link>
                </article>
              )
            )}
          </div>
        </section>

        {/* ─── Flagship Work & Products (Visual Bento) ───────────── */}
        <section id="work" className={`${SECTION} scroll-mt-20`}>
          <SectionHead
            title="Selected work."
            sub="Real statuses, live code."
            action={
              <Link
                href="/apps"
                onClick={track('work_see_all', '/apps', 'work')}
                className={`${BTN_QUIET_SM} group gap-1.5`}
              >
                <span>All 9 projects</span>
                <ArrowRight
                  size={14}
                  className="transition-transform duration-150 ease-out group-hover:translate-x-0.5"
                />
              </Link>
            }
          />
          <div className="grid grid-cols-1 gap-3.5 md:grid-cols-6 md:gap-[18px]">
            {caseStudies.map((s) => (
              <Tile key={s.name} study={s} />
            ))}
          </div>
          <p className="mt-4 flex flex-wrap items-center gap-x-2 text-[15px] text-soft">
            <span>Also built: {alsoBuilt}</span>
            <Link
              href="/apps"
              className="focus-ring group inline-flex min-h-[44px] items-center gap-1.5 font-medium text-green underline decoration-green/35 underline-offset-[5px] transition-[color,text-decoration-color] duration-150 ease-out hover:text-green-hover hover:decoration-green"
            >
              <span>See archive</span>
              <ArrowRight
                size={14}
                className="transition-transform duration-150 ease-out group-hover:translate-x-0.5"
              />
            </Link>
          </p>
        </section>

        {/* ─── Free Engineering Toolkit (Compact Rows) + Teardown ── */}
        <section id="free-tools" className={`${SECTION} scroll-mt-20`}>
          <SectionHead
            title="Free kits & tools."
            sub="Extracted from real cloud accounts and Flutter apps."
            action={
              <Link
                href="/free"
                onClick={track('free_tools_all', '/free', 'free_tools')}
                className={`${BTN_QUIET_SM} group gap-1.5`}
              >
                <span>All 6 free tools</span>
                <ArrowRight
                  size={14}
                  className="transition-transform duration-150 ease-out group-hover:translate-x-0.5"
                />
              </Link>
            }
          />

          <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
            {featuredTools.map((tool) => (
              <Link
                key={tool.slug}
                href={tool.href}
                onClick={track(`free_tool_${tool.slug}`, tool.href, 'free_tools')}
                className="focus-ring group flex items-center justify-between gap-4 rounded-card border border-ink/[0.08] bg-mist-hi px-6 py-5 shadow-[inset_0_1px_0_rgba(255,255,255,.75),0_1px_2px_rgba(18,32,26,.04),0_12px_24px_-20px_rgba(18,32,26,.18)] transition-[transform,border-color,box-shadow] duration-150 ease-out [-webkit-tap-highlight-color:transparent] hover:border-ink/[0.16] hover:shadow-[inset_0_1px_0_rgba(255,255,255,.85),0_2px_4px_rgba(18,32,26,.05),0_16px_32px_-20px_rgba(18,32,26,.22)] motion-safe:active:scale-[0.99]"
              >
                <div className="min-w-0">
                  <span className="inline-flex items-center rounded-full bg-forest/[0.07] px-2.5 py-0.5 text-[13px] font-semibold text-green">
                    {tool.category === 'cloud' ? 'Cloud' : 'Flutter'} · {tool.kind}
                  </span>
                  <h3 className="mt-2 font-display text-[20px] font-semibold leading-[1.2] tracking-[-0.015em] text-ink transition-colors duration-150 ease-out group-hover:text-green">
                    {tool.title}
                  </h3>
                  <p className="mt-1 text-[15px] text-soft">{tool.meta}</p>
                </div>
                <span
                  aria-hidden="true"
                  className="relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-forest/[0.06] text-ink/70 ring-1 ring-inset ring-ink/[0.07] transition-[background-color,color,box-shadow] duration-200 ease-out group-hover:bg-forest group-hover:text-cream group-hover:shadow-[0_6px_14px_-6px_rgba(20,32,27,.55)] group-hover:ring-forest"
                >
                  <ArrowRight
                    size={15}
                    className="transition-[transform,opacity] duration-200 ease-out motion-safe:group-hover:translate-x-8 motion-safe:group-hover:opacity-0"
                  />
                  <ArrowRight
                    size={15}
                    className="absolute hidden -translate-x-8 opacity-0 transition-[transform,opacity] duration-200 ease-out motion-safe:block motion-safe:group-hover:translate-x-0 motion-safe:group-hover:opacity-100"
                  />
                </span>
              </Link>
            ))}
          </div>

          <div id="teardown" className="scroll-mt-24">
            <TeardownBanner
              section="home"
              track="both"
              heading="Free 10-minute Loom teardown."
              body="Drop your email and optional link. I'll send a short video with your top three fixes."
              note={['5 spots / mo.', 'no pitch.']}
            />
          </div>
        </section>

        {/* ─── Compact Track Record (Executive Strip, Zero CV Wall) ─ */}
        <section id="experience" className={`${SECTION} scroll-mt-20`}>
          <SectionHead
            title="Track record."
            action={
              <Link
                href="/about"
                onClick={track('experience_about', '/about', 'experience')}
                className={`${BTN_QUIET_SM} group gap-1.5`}
              >
                <span>Full story</span>
                <ArrowRight
                  size={14}
                  className="transition-transform duration-150 ease-out group-hover:translate-x-0.5"
                />
              </Link>
            }
          />

          <ul className="border-t border-line">
            {trackRecord.map((row) => (
              <li
                key={row.org}
                className="grid grid-cols-1 gap-1.5 border-b border-line py-5 md:grid-cols-[220px_220px_1fr_auto] md:items-baseline md:gap-6"
              >
                <span className="flex items-center gap-2.5 font-display text-[20px] font-semibold tracking-[-0.015em] text-ink">
                  <span
                    aria-hidden="true"
                    className={`h-2 w-2 shrink-0 rounded-full ${
                      row.now ? 'bg-status-live' : 'bg-line-strong'
                    }`}
                  />
                  {row.org}
                </span>
                <span className="text-[16px] font-medium text-green">{row.role}</span>
                <span className="text-[16px] text-soft">{row.impact}</span>
                <span className="text-[15px] tabular-nums text-soft md:text-right">{row.when}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* ─── Build in Public: Sunday Videos ───────────────────── */}
        <section id="videos" className={`${SECTION} scroll-mt-20`}>
          <SectionHead
            title="Sunday videos."
            sub="What I built that week, with the real numbers."
            action={
              <Link
                href={siteMetadata.youtube ?? 'https://youtube.com/@ahmed-mannai'}
                onClick={track('videos_subscribe_yt', 'youtube', 'videos')}
                className={`${BTN_QUIET_SM} group gap-1.5`}
              >
                <span>YouTube</span>
                <ArrowUpRight
                  size={14}
                  className="transition-transform duration-150 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>
            }
          />
          <div className="grid grid-cols-1 gap-7 md:grid-cols-[1.5fr_1fr]">
            <Link
              href={`https://www.youtube.com/watch?v=${latest.youtubeId}`}
              className="focus-ring group block rounded-card text-inherit transition-transform duration-150 ease-out [-webkit-tap-highlight-color:transparent] motion-safe:active:scale-[0.99]"
              onClick={track('video_latest', latest.youtubeId, 'videos')}
            >
              <div
                className="halo relative rounded-card"
                style={
                  {
                    '--halo': `url(https://img.youtube.com/vi/${latest.youtubeId}/mqdefault.jpg)`,
                    '--halo-inset': '22% 5% -10% 5%',
                    '--halo-opacity': '0.55',
                  } as CSSProperties
                }
              >
                <Image
                  src={`https://img.youtube.com/vi/${latest.youtubeId}/maxresdefault.jpg`}
                  alt={latest.title}
                  width={1280}
                  height={720}
                  sizes="(min-width: 768px) 660px, 100vw"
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
              <b className="mt-4 block font-display text-[21px] font-semibold leading-[1.22] tracking-[-0.015em] text-ink transition-colors duration-150 ease-out group-hover:text-green">
                {latest.title}
              </b>
              <span className="mt-1 block text-[15px] text-soft">{fmtDay(latest.publishedAt)}</span>
            </Link>

            <div className="grid content-start gap-[18px]">
              {more.slice(0, 3).map((v) => (
                <Link
                  key={v.youtubeId}
                  href={`https://www.youtube.com/watch?v=${v.youtubeId}`}
                  className="focus-ring group grid min-h-[44px] grid-cols-[128px_1fr] items-center gap-4 rounded-thumb text-inherit transition-transform duration-150 ease-out [-webkit-tap-highlight-color:transparent] motion-safe:active:scale-[0.99] md:grid-cols-[164px_1fr]"
                  onClick={track('video_more', v.youtubeId, 'videos')}
                >
                  <Image
                    src={`https://img.youtube.com/vi/${v.youtubeId}/mqdefault.jpg`}
                    alt=""
                    width={320}
                    height={180}
                    className="aspect-video w-full rounded-thumb object-cover shadow-[0_18px_36px_-22px_rgba(18,32,26,.35)] ring-1 ring-inset ring-ink/[0.08]"
                  />
                  <div>
                    <b className="block font-display text-[17px] font-semibold leading-[1.25] tracking-[-0.01em] text-ink transition-colors duration-150 ease-out group-hover:text-green">
                      {v.title}
                    </b>
                    <span className="mt-1 block text-[15px] text-soft">
                      {fmtMonth(v.publishedAt)}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ─── Writing (Clean 3-Row Editorial Index) ────────────── */}
        <section id="writing" className={`${SECTION} scroll-mt-20`}>
          <SectionHead
            title="Writing."
            action={
              <Link
                href="/blog"
                onClick={track('writing_all', '/blog', 'writing')}
                className={`${BTN_QUIET_SM} group gap-1.5`}
              >
                <span>All posts</span>
                <ArrowRight
                  size={14}
                  className="transition-transform duration-150 ease-out group-hover:translate-x-0.5"
                />
              </Link>
            }
          />
          <div className="border-t border-line">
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
                className="focus-ring group -mx-3 flex flex-col gap-1 rounded-xl border-b border-line px-3 py-5 font-display text-[20px] font-semibold leading-[1.3] tracking-[-0.015em] text-ink transition-colors duration-150 ease-out hover:bg-ink/[0.03] hover:text-green md:flex-row md:items-baseline md:justify-between md:gap-6 md:text-[22px]"
              >
                <span>{p.title}</span>
                <span className="whitespace-nowrap font-sans text-[15px] font-normal tabular-nums tracking-normal text-soft">
                  {fmtMonth(p.date)}
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>

      {/* ─── Close: forest band ─────────────────────────────────── */}
      <section className="stage mt-[72px] bg-forest py-14 md:mt-[104px] md:py-16">
        <div className={`${WRAP} grid grid-cols-1 gap-11 md:grid-cols-2 md:gap-14`}>
          <div>
            <h2 className="font-display text-[30px] font-semibold leading-[1.1] tracking-[-0.02em] text-cream md:text-[36px]">
              One email each Sunday.
            </h2>
            <p className="mb-5 mt-2 max-w-[34ch] text-cream-soft">
              The new video and the real numbers behind it.
            </p>
            <NewsletterForm tone="dark" section="home_close" />
          </div>
          <div className="md:border-l md:border-cream/[0.12] md:pl-14">
            <h2 className="font-display text-[30px] font-semibold leading-[1.1] tracking-[-0.02em] text-cream md:text-[36px]">
              Or talk to me.
            </h2>
            <p className="mb-5 mt-2 max-w-[34ch] text-cream-soft">
              App, cloud, or both. Twenty minutes.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/book"
                className={BTN_CREAM}
                onClick={track('close_book_call', '/book', 'close')}
              >
                Book a 20-min call
              </Link>
              <Link
                href="/free/teardown"
                onClick={track('close_free_teardown', '/free/teardown', 'close')}
                className="focus-ring-dark group inline-flex min-h-[44px] items-center gap-1.5 text-[15px] font-medium text-cream underline decoration-cream/40 underline-offset-[5px] transition-[color,text-decoration-color] duration-150 ease-out hover:text-cream hover:decoration-cream"
              >
                <span>Free teardown</span>
                <ArrowRight
                  size={14}
                  className="transition-transform duration-150 ease-out group-hover:translate-x-0.5"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
