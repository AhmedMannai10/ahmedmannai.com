'use client'

import Image from 'next/image'
import { CSSProperties, ReactNode } from 'react'
import posthog from '../lib/posthog-browser'
import BrandMark from '@/components/BrandMark'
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
  roles,
  skills,
  featuredPostSlugs,
  portrait,
  type CaseStudy,
} from '@/data/homeData'

const WRAP = 'mx-auto w-full max-w-wrap px-5 md:px-6'
const SECTION = 'pt-[72px] md:pt-[112px]'

const BTN_PRIMARY =
  'focus-ring inline-flex min-h-[48px] items-center justify-center rounded-full bg-forest px-[26px] text-[17px] font-medium text-cream shadow-[inset_0_1px_0_rgba(255,255,255,.1),0_1px_2px_rgba(20,32,27,.4),0_12px_22px_-12px_rgba(20,32,27,.6)] hover:bg-forest-hi hover:text-cream active:scale-[0.97] motion-safe:transition-transform'
const BTN_SECONDARY =
  'focus-ring inline-flex min-h-[48px] items-center justify-center rounded-full border border-line-strong bg-mist-hi px-[22px] text-[16px] font-semibold text-green shadow-[0_1px_2px_rgba(18,32,26,.04)] hover:border-green hover:text-green-hover active:scale-[0.97] motion-safe:transition-transform'
const BTN_QUIET_SM =
  'focus-ring inline-flex min-h-[44px] items-center rounded-full border border-line-strong bg-mist-hi px-4 text-[15px] font-semibold text-green hover:border-ink hover:text-green-hover active:scale-[0.97] motion-safe:transition-transform'
const BTN_CREAM =
  'focus-ring inline-flex min-h-[48px] items-center justify-center rounded-full bg-cream px-[26px] text-[17px] font-medium text-forest hover:bg-white hover:text-forest active:scale-[0.97] motion-safe:transition-transform'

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

function Underline({ children }: { children: ReactNode }) {
  return (
    <span className="relative inline-block whitespace-nowrap">
      {children}
      <svg
        viewBox="0 0 240 14"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="hand-mark pointer-events-none absolute -bottom-[0.08em] -left-[2%] h-[0.22em] w-[104%] overflow-visible fill-none stroke-green [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:5]"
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
        className="hand-mark pointer-events-none absolute -left-[16px] -top-[8px] h-[calc(100%+16px)] w-[calc(100%+30px)] overflow-visible fill-none stroke-green [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:2.5]"
      >
        <path d="M16 34C10 14 58 4 108 5c50 1 86 10 83 28-3 17-52 23-99 22C48 54 6 48 13 27c3-9 16-15 30-18" />
      </svg>
    </span>
  )
}

function SectionHead({
  eyebrow,
  title,
  sub,
  action,
}: {
  eyebrow?: string
  title: string
  sub: string
  action?: ReactNode
}) {
  return (
    <div className="mb-8 flex flex-col gap-4 md:mb-11 md:flex-row md:items-end md:justify-between">
      <div>
        {eyebrow && (
          <p className="mb-2.5 inline-flex items-center gap-2 text-[15px] font-semibold text-green">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-green" />
            {eyebrow}
          </p>
        )}
        <h2 className="max-w-[20ch] font-display text-[32px] font-semibold leading-[1.06] tracking-[-0.03em] text-ink md:text-[46px]">
          {title}
        </h2>
        <p className="mt-3 max-w-[48ch] text-[18px] leading-[1.45] text-soft md:text-[20px]">
          {sub}
        </p>
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  )
}

/* ── Case-study & product tiles: flat forest stages with grain ── */

const TILE_SPAN = {
  big: 'md:col-span-4 md:min-h-[520px]',
  small: 'md:col-span-2 md:min-h-[520px]',
  half: 'md:col-span-3 md:min-h-[470px]',
}

function Tile({ study }: { study: CaseStudy }) {
  const { pic } = study
  return (
    <article
      className={`stage group relative flex flex-col overflow-hidden rounded-tile border border-cream/[0.07] bg-forest shadow-[0_30px_60px_-32px_rgba(20,32,27,.55)] ${study.href ? 'active:scale-[0.99] motion-safe:transition-transform' : ''} ${TILE_SPAN[study.size]}`}
    >
      {study.note && (
        <span
          aria-hidden="true"
          className={`pointer-events-none mx-[22px] mt-4 block -rotate-2 font-hand text-[25px] leading-[1.05] text-note md:absolute md:right-[32px] md:top-[32px] md:m-0 md:rotate-3 md:text-right ${
            study.size === 'half' ? 'md:max-w-[165px]' : 'md:max-w-[200px]'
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
        <div className="mt-1 flex flex-wrap items-center gap-x-5 gap-y-1">
          {study.href && (
            <Link
              href={study.href}
              onClick={track(`work_${study.name.toLowerCase()}`, study.href, 'work')}
              className="focus-ring inline-flex min-h-[44px] items-center font-medium text-cream underline decoration-cream/40 underline-offset-[5px] after:absolute after:inset-0 after:content-[''] hover:text-cream hover:decoration-cream"
            >
              {study.linkLabel ?? 'Read the case study'}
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
              className="focus-ring relative z-10 inline-flex min-h-[36px] items-center rounded-full border border-cream/[0.2] bg-cream/[0.08] px-3.5 text-[14px] font-medium text-cream hover:border-cream/50 hover:bg-cream/[0.14] hover:text-cream"
            >
              {study.secondaryLabel} ↗
            </Link>
          )}
        </div>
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

      {pic.kind === 'kit' && (
        <div className="mt-auto px-[22px] pb-7 pt-6 md:px-8 md:pb-8">
          <div className="rounded-[20px] border border-cream/[0.12] bg-forest-deep/65 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,.06)] motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-out motion-safe:group-hover:-translate-y-1">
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
                  <p className="font-display text-[17px] font-semibold text-cream">
                    TanBase Mobile
                  </p>
                  <p className="text-[14px] text-cream-soft">Flutter + Supabase</p>
                </div>
              </div>
              <span className="rounded-full bg-cream px-3 py-1 font-display text-[15px] font-semibold text-forest">
                {pic.price}
              </span>
            </div>
            <ul className="mt-4 space-y-2">
              {pic.modules.map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-[15px] text-cream-soft">
                  <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-note" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {pic.kind === 'icon' && (
        <div className="mt-auto px-[22px] pb-7 pt-6 md:px-9 md:pb-8">
          <div className="flex flex-col items-center justify-between gap-5 rounded-[20px] border border-cream/[0.12] bg-forest-deep/65 px-5 py-6 shadow-[inset_0_1px_0_rgba(255,255,255,.06)] motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-out motion-safe:group-hover:-translate-y-1">
            <Image
              src={pic.src}
              alt={pic.alt}
              width={108}
              height={108}
              className="h-[108px] w-[108px] rounded-[26px] shadow-[0_20px_44px_-12px_rgba(8,14,11,.75)]"
            />
            <div className="flex flex-wrap justify-center gap-2 text-[13px] font-medium text-cream-soft">
              <span className="rounded-full border border-cream/[0.12] bg-cream/[0.05] px-3 py-1">
                AI discovery
              </span>
              <span className="rounded-full border border-cream/[0.12] bg-cream/[0.05] px-3 py-1">
                Local brands
              </span>
              <span className="rounded-full border border-cream/[0.12] bg-cream/[0.05] px-3 py-1">
                Co-founded
              </span>
            </div>
          </div>
        </div>
      )}

      {pic.kind === 'system' && (
        <div className="mt-auto px-[22px] pb-7 pt-6 md:px-9 md:pb-8">
          <div className="rounded-[20px] border border-cream/[0.12] bg-forest-deep/65 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,.06)] motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-out motion-safe:group-hover:-translate-y-1">
            <div className="flex items-center justify-between gap-2 border-b border-cream/[0.1] pb-3.5 text-[14px] text-cream-soft">
              <span>Production modules</span>
              <span className="font-medium text-cream">{pic.stack}</span>
            </div>
            <div className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {pic.modules.map((m) => (
                <div
                  key={m.label}
                  className="rounded-[12px] border border-cream/[0.08] bg-cream/[0.04] px-3.5 py-2.5"
                >
                  <p className="font-display text-[16px] font-semibold text-cream">{m.label}</p>
                  <p className="mt-0.5 text-[14px] text-cream-soft">{m.detail}</p>
                </div>
              ))}
            </div>
          </div>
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
  const featuredTools = featuredFreeSlugs
    .map((slug) => freeResources.find((r) => r.slug === slug))
    .filter((r): r is (typeof freeResources)[number] => Boolean(r))

  return (
    <>
      <div className={WRAP}>
        {/* ─── Hero: Editorial split with signature Forest Green brand card ─── */}
        <section className="grid grid-cols-1 items-center gap-10 pb-12 pt-8 md:pb-16 md:pt-14 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)] lg:gap-14">
          {/* Left: Positioning & Dual-Funnel CTAs */}
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-mist-hi px-3.5 py-1.5 text-[14px] font-medium text-ink shadow-[0_1px_2px_rgba(18,32,26,.04)] sm:text-[15px]">
              <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-status-live" />
              <span>Product engineer · Building in public</span>
            </div>

            <h1 className="mt-5 max-w-[13ch] font-display text-[42px] font-semibold leading-[1.03] tracking-[-0.035em] text-ink sm:text-[56px] lg:text-[66px]">
              I build the app and the <Underline>cloud</Underline> behind it.
            </h1>

            <p className="mt-5 max-w-[44ch] text-[19px] leading-[1.45] text-body md:text-[21px]">
              I&rsquo;m Ahmed Mannai. I take Flutter products from empty repo to App Store approval,
              and harden the Terraform, Supabase, and cloud infrastructure that keep them fast under
              real load.
            </p>

            <div className="mt-7 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Link
                href="/book"
                className={BTN_PRIMARY}
                onClick={track('hero_book_call', '/book', 'hero')}
              >
                Book a 20-min intro call
              </Link>
              <a
                href="#teardown"
                className={BTN_SECONDARY}
                onClick={track('hero_free_teardown', '#teardown', 'hero')}
              >
                Get a free 10-min teardown
              </a>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-1 text-[15px] text-soft">
              <a
                href="#videos"
                onClick={track('hero_latest_video', '#videos', 'hero')}
                className="focus-ring inline-flex min-h-[44px] items-center gap-1.5 font-medium text-green underline decoration-green/35 underline-offset-[5px] hover:text-green-hover hover:decoration-green"
              >
                Watch Sunday&rsquo;s build video →
              </a>
              <span aria-hidden="true" className="hidden text-faint sm:inline">
                ·
              </span>
              <span>Flutter, Supabase, GCP, Azure &amp; AWS</span>
            </div>
          </div>

          {/* Right: Signature Forest Green Brand Stage */}
          <div className="stage relative overflow-hidden rounded-tile border border-cream/[0.08] bg-forest p-5 shadow-[0_36px_72px_-30px_rgba(20,32,27,.62)] sm:p-6">
            {/* Top brand bar */}
            <div className="flex items-center justify-between gap-2">
              <div className="flex min-w-0 items-center gap-2.5">
                <BrandMark size={28} tone="cream" />
                <span className="truncate font-display text-[16px] font-semibold tracking-[-0.01em] text-cream">
                  Ahmed Mannai
                </span>
              </div>
              <span
                className="glass-pill status-dot inline-flex shrink-0 items-center gap-[7px] whitespace-nowrap rounded-full border border-cream/[0.16] bg-cream/[0.08] py-1 pl-2.5 pr-3 text-[13px] font-semibold text-cream"
                style={{ '--dot': STATUS_DOT.live } as CSSProperties}
              >
                Sunday videos
              </span>
            </div>

            {/* Framed portrait */}
            <div className="relative mt-4 aspect-[4/3.5] w-full overflow-hidden rounded-[20px] border border-cream/[0.14] bg-forest-deep">
              <Image
                src={portrait}
                alt="Portrait of Ahmed Mannai"
                fill
                priority
                sizes="(min-width: 1024px) 440px, 100vw"
                className="object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-forest-deep/90 via-forest-deep/35 to-transparent"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-3.5 left-4 -rotate-2 font-hand text-[24px] leading-[1.05] text-note drop-shadow-[0_2px_8px_rgba(0,0,0,.55)] sm:text-[26px]"
              >
                real code, real numbers.
              </span>
            </div>

            {/* Live shipping telemetry inside the forest stage */}
            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <Link
                href="https://tannya.app"
                onClick={track('hero_card_tannya', 'https://tannya.app', 'hero')}
                className="focus-ring group rounded-[16px] border border-cream/[0.12] bg-cream/[0.06] px-3.5 py-3 hover:border-cream/30 hover:bg-cream/[0.1]"
              >
                <span className="flex items-center gap-1.5 text-[13px] text-cream-soft">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full"
                    style={{ background: STATUS_DOT.building }}
                  />
                  Building now
                </span>
                <span className="mt-1 block font-display text-[17px] font-semibold text-cream group-hover:underline">
                  Tannya ↗
                </span>
              </Link>

              <Link
                href="/apps/skillscan"
                onClick={track('hero_card_skillscan', '/apps/skillscan', 'hero')}
                className="focus-ring group rounded-[16px] border border-cream/[0.12] bg-cream/[0.06] px-3.5 py-3 hover:border-cream/30 hover:bg-cream/[0.1]"
              >
                <span className="flex items-center gap-1.5 text-[13px] text-cream-soft">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full"
                    style={{ background: STATUS_DOT.live }}
                  />
                  Live on iOS
                </span>
                <span className="mt-1 block font-display text-[17px] font-semibold text-cream group-hover:underline">
                  SkillScan →
                </span>
              </Link>
            </div>
          </div>
        </section>

        {/* ─── Outcome Proof Bar ─────────────────────────────────── */}
        <div className="grid grid-cols-2 gap-x-5 gap-y-6 border-y border-line py-8 md:grid-cols-4 md:gap-6 md:py-10">
          {proof.map((p) => (
            <div key={p.label}>
              <b className="block font-display text-[24px] font-semibold leading-[1.15] tracking-[-0.02em] text-ink sm:text-[28px] lg:text-[31px]">
                {p.value}
                {p.ring && <Ring>{p.ring}</Ring>}
              </b>
              <span className="mt-1 block text-[15px] leading-[1.35] text-soft">{p.label}</span>
            </div>
          ))}
        </div>

        {/* ─── Services / Work With Me ───────────────────────────── */}
        <section id="services" className={`${SECTION} scroll-mt-20`}>
          <SectionHead
            eyebrow="Work with me"
            title="Two ways to build together. One free way to test me first."
            sub="Whether you are shipping a first mobile version or hardening a system that already has users, you get one engineer who owns both sides."
          />

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            {services.map((s) =>
              s.featured ? (
                <article
                  key={s.id}
                  className="stage relative flex flex-col overflow-hidden rounded-card border border-cream/[0.08] bg-forest p-6 shadow-[0_28px_56px_-28px_rgba(20,32,27,.6)] md:p-7"
                >
                  {s.note && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-6 top-5 rotate-3 text-right font-hand text-[23px] leading-[1.05] text-note"
                    >
                      {s.note.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </span>
                  )}
                  <p className="text-[14px] font-semibold text-cream-soft">{s.audience}</p>
                  <h3 className="mt-2 max-w-[16ch] font-display text-[25px] font-semibold leading-[1.15] tracking-[-0.02em] text-cream">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-[14px] font-medium text-note">{s.tag}</p>
                  <p className="mt-3 text-[16px] leading-[1.55] text-cream-soft">{s.summary}</p>
                  <ul className="mt-5 flex-1 space-y-2.5 border-t border-cream/[0.12] pt-5">
                    {s.deliverables.map((d) => (
                      <li key={d} className="flex gap-2.5 text-[15px] text-cream">
                        <span
                          aria-hidden="true"
                          className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-note"
                        />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href={s.ctaHref}
                    onClick={track(`service_${s.id}`, s.ctaHref, 'services')}
                    className={`${BTN_CREAM} mt-6 w-full`}
                  >
                    {s.ctaLabel}
                  </a>
                </article>
              ) : (
                <article
                  key={s.id}
                  className="flex flex-col rounded-card border border-ink/[0.09] bg-mist-hi p-6 shadow-[0_1px_2px_rgba(18,32,26,.04),0_16px_32px_-24px_rgba(18,32,26,.2)] md:p-7"
                >
                  <p className="text-[14px] font-semibold text-green">{s.audience}</p>
                  <h3 className="mt-2 font-display text-[25px] font-semibold leading-[1.15] tracking-[-0.02em] text-ink">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-[14px] font-medium text-soft">{s.tag}</p>
                  <p className="mt-3 text-[16px] leading-[1.55] text-body">{s.summary}</p>
                  <ul className="mt-5 flex-1 space-y-2.5 border-t border-line pt-5">
                    {s.deliverables.map((d) => (
                      <li key={d} className="flex gap-2.5 text-[15px] text-ink">
                        <span
                          aria-hidden="true"
                          className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-green"
                        />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={s.ctaHref}
                    onClick={track(`service_${s.id}`, s.ctaHref, 'services')}
                    className={`${BTN_QUIET_SM} mt-6 justify-center`}
                  >
                    {s.ctaLabel} →
                  </Link>
                </article>
              )
            )}
          </div>
        </section>

        {/* ─── Flagship Work & Products (Unified, No Duplication) ── */}
        <section id="work" className={`${SECTION} scroll-mt-20`}>
          <SectionHead
            eyebrow="Shipped work & products"
            title="Things I built — live, on sale, and in production."
            sub="Every project carries its honest status and the full story, including the parts that broke along the way."
            action={
              <Link
                href="/apps"
                onClick={track('work_see_all', '/apps', 'work')}
                className={BTN_QUIET_SM}
              >
                See all 9 projects →
              </Link>
            }
          />
          <div className="grid grid-cols-1 gap-3.5 md:grid-cols-6 md:gap-[18px]">
            {caseStudies.map((s) => (
              <Tile key={s.name} study={s} />
            ))}
          </div>
          <p className="mt-6 text-[16px] text-soft">
            <strong className="font-semibold text-ink">Also built:</strong> {alsoBuilt}{' '}
            <Link
              href="/apps"
              className="focus-ring inline-block py-2 font-medium text-green underline decoration-green/35 underline-offset-[4px] hover:text-green-hover hover:decoration-green"
            >
              Browse the full archive
            </Link>
          </p>
        </section>

        {/* ─── Free Engineering Toolkit + Inline Loom Teardown ───── */}
        <section id="free-tools" className={`${SECTION} scroll-mt-20`}>
          <SectionHead
            eyebrow="Free engineering toolkit"
            title="Steal my production checklists and kits."
            sub="Extracted straight from real AWS, GCP and Azure accounts and ten Flutter apps. Run them in your browser or copy the code."
            action={
              <Link
                href="/free"
                onClick={track('free_tools_all', '/free', 'free_tools')}
                className={BTN_QUIET_SM}
              >
                Browse all 6 free tools →
              </Link>
            }
          />

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {featuredTools.map((tool) => (
              <Link
                key={tool.slug}
                href={tool.href}
                onClick={track(`free_tool_${tool.slug}`, tool.href, 'free_tools')}
                className="focus-ring group flex flex-col rounded-card border border-ink/[0.08] bg-mist-hi p-6 shadow-[0_1px_2px_rgba(18,32,26,.04),0_14px_30px_-22px_rgba(18,32,26,.18)] hover:border-green/50"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center rounded-full bg-forest/[0.08] px-3 py-1 text-[13px] font-semibold text-green">
                    {tool.category === 'cloud' ? 'Cloud & infra' : 'Flutter & mobile'}
                  </span>
                  <span className="text-[14px] text-soft">{tool.kind}</span>
                </div>
                <h3 className="mt-3.5 font-display text-[22px] font-semibold leading-[1.2] tracking-[-0.015em] text-ink group-hover:text-green">
                  {tool.title}
                </h3>
                <p className="mt-2 flex-1 text-[16px] leading-[1.55] text-soft">{tool.line}</p>
                <div className="mt-5 flex items-center justify-between gap-4 border-t border-line pt-4 text-[15px]">
                  <span className="text-faint">{tool.meta}</span>
                  <span className="font-semibold text-green group-hover:text-green-hover">
                    {tool.cta} →
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div id="teardown" className="scroll-mt-24">
            <TeardownBanner
              section="home"
              track="both"
              heading="Want me to look at your app or cloud for free?"
              body="I do five free 10-minute Loom teardowns a month. Drop your email and optional link — I will reply within 24 hours with a short video covering the top three things worth fixing first."
              note={['5 spots a month.', 'no pitch.']}
            />
          </div>
        </section>

        {/* ─── Track Record & Core Depth (Reframed from CV) ─────── */}
        <section id="experience" className={`${SECTION} scroll-mt-20`}>
          <SectionHead
            eyebrow="Track record"
            title="Where I've earned this."
            sub="Building zero-to-one products alongside founders, and keeping high-traffic systems standing."
            action={
              <Link
                href="/about"
                onClick={track('experience_about', '/about', 'experience')}
                className={BTN_QUIET_SM}
              >
                Read my full story →
              </Link>
            }
          />

          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
            {/* Timeline */}
            <div>
              {roles.map((r, i) => {
                const last = i === roles.length - 1
                return (
                  <div key={r.title} className="grid grid-cols-[14px_1fr] gap-x-6">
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
                    <div className={last ? '' : 'pb-9'}>
                      <p className="text-[15px] text-soft">{r.when}</p>
                      <h3 className="mt-0.5 font-display text-[22px] font-semibold tracking-[-0.015em] text-ink md:text-2xl">
                        {r.title}
                      </h3>
                      <p className="font-medium text-green">{r.org}</p>
                      <ul className="mt-2.5 max-w-[58ch]">
                        {r.outcomes.map((o) => (
                          <li
                            key={o}
                            className="relative mt-1.5 pl-[17px] text-[16px] text-body before:absolute before:left-0 before:top-[0.68em] before:h-[5px] before:w-[5px] before:rounded-full before:bg-green/70 before:content-['']"
                          >
                            {o}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Core Depth Card */}
            <aside className="rounded-card border border-ink/[0.08] bg-mist-hi p-6 shadow-[0_1px_2px_rgba(18,32,26,.04),0_14px_30px_-22px_rgba(18,32,26,.18)] md:p-7 lg:sticky lg:top-24">
              <h3 className="font-display text-[22px] font-semibold tracking-[-0.015em] text-ink">
                Core stack, by real depth
              </h3>
              <p className="mt-1.5 text-[15px] text-soft">
                Sorted by production mileage, not buzzwords.
              </p>

              <div className="mt-6 space-y-6">
                {skills.map((g, idx) => (
                  <div key={g.heading} className={idx > 0 ? 'border-t border-line pt-5' : ''}>
                    <h4 className="text-[14px] font-semibold text-green">{g.heading}</h4>
                    <ul className="mt-2.5 flex flex-wrap gap-2">
                      {g.items.map((s) => (
                        <li
                          key={s}
                          className="rounded-full border border-line bg-mist px-3 py-1 text-[14px] font-medium text-ink"
                        >
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </section>

        {/* ─── Build in Public: Sunday Videos ───────────────────── */}
        <section id="videos" className={`${SECTION} scroll-mt-20`}>
          <SectionHead
            eyebrow="Build in public"
            title="A new video every Sunday."
            sub="What I built that week, with the real numbers — wins, rejections, and lessons."
            action={
              <Link
                href={siteMetadata.youtube ?? 'https://youtube.com/@ahmed-mannai'}
                onClick={track('videos_subscribe_yt', 'youtube', 'videos')}
                className={BTN_QUIET_SM}
              >
                Subscribe on YouTube ↗
              </Link>
            }
          />
          <div className="grid grid-cols-1 gap-7 md:grid-cols-[1.5fr_1fr]">
            <Link
              href={`https://www.youtube.com/watch?v=${latest.youtubeId}`}
              className="focus-ring group block rounded-card text-inherit"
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
                  className="aspect-video w-full rounded-card object-cover shadow-[0_24px_44px_-24px_rgba(18,32,26,.35)]"
                />
                <span
                  aria-hidden="true"
                  className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-forest/90 px-4 py-2 text-[14px] font-medium text-cream backdrop-blur-md motion-safe:transition-transform motion-safe:group-hover:scale-[1.03]"
                >
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
                    <path d="M2.5 1.5v9l8-4.5-8-4.5z" />
                  </svg>
                  Watch latest
                </span>
              </div>
              <b className="mt-4 block font-display text-[22px] font-semibold leading-[1.22] tracking-[-0.015em] text-ink group-hover:text-green">
                {latest.title}
              </b>
              <span className="mt-1 block text-[15px] text-soft">
                {fmtDay(latest.publishedAt)} · YouTube
              </span>
            </Link>

            <div className="grid content-start gap-[18px]">
              {more.slice(0, 3).map((v) => (
                <Link
                  key={v.youtubeId}
                  href={`https://www.youtube.com/watch?v=${v.youtubeId}`}
                  className="focus-ring group grid grid-cols-[128px_1fr] items-center gap-4 rounded-thumb text-inherit md:grid-cols-[164px_1fr]"
                  onClick={track('video_more', v.youtubeId, 'videos')}
                >
                  <Image
                    src={`https://img.youtube.com/vi/${v.youtubeId}/mqdefault.jpg`}
                    alt=""
                    width={320}
                    height={180}
                    className="aspect-video w-full rounded-thumb object-cover shadow-[0_18px_36px_-22px_rgba(18,32,26,.35)]"
                  />
                  <div>
                    <b className="block font-display text-[17px] font-semibold leading-[1.25] tracking-[-0.01em] text-ink group-hover:text-green">
                      {v.title}
                    </b>
                    <span className="mt-1 block text-[14px] text-soft">
                      {fmtMonth(v.publishedAt)}
                    </span>
                  </div>
                </Link>
              ))}
              <Link
                href="/videos"
                onClick={track('videos_all', '/videos', 'videos')}
                className="focus-ring inline-flex min-h-[44px] items-center font-medium text-green underline decoration-green/35 underline-offset-[5px] hover:text-green-hover hover:decoration-green"
              >
                See all videos →
              </Link>
            </div>
          </div>
        </section>

        {/* ─── Writing ──────────────────────────────────────────── */}
        <section id="writing" className={`${SECTION} scroll-mt-20`}>
          <SectionHead
            eyebrow="Field notes"
            title="Writing."
            sub="Deep technical notes from shipping apps and running cloud infrastructure the hard way."
            action={
              <Link
                href="/blog"
                onClick={track('writing_all', '/blog', 'writing')}
                className={BTN_QUIET_SM}
              >
                All writing →
              </Link>
            }
          />
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {featured.map((p) => {
              const minutes = Math.max(1, Math.round(p.readingTime?.minutes ?? 4))
              return (
                <Link
                  key={p.slug}
                  href={`/blog/${p.slug}`}
                  onClick={() =>
                    posthog.capture('featured_post_clicked', {
                      post_title: p.title,
                      section: 'writing',
                    })
                  }
                  className="focus-ring group flex flex-col rounded-card border border-ink/[0.08] bg-mist-hi p-6 shadow-[0_1px_2px_rgba(18,32,26,.04),0_14px_30px_-22px_rgba(18,32,26,.18)] hover:border-green/50"
                >
                  <p className="text-[14px] text-soft">
                    {fmtMonth(p.date)} · {minutes} min read
                  </p>
                  <h3 className="mt-2.5 flex-1 font-display text-[21px] font-semibold leading-[1.25] tracking-[-0.015em] text-ink group-hover:text-green">
                    {p.title}
                  </h3>
                  <span className="mt-5 inline-flex items-center text-[15px] font-semibold text-green group-hover:text-green-hover">
                    Read article →
                  </span>
                </Link>
              )
            })}
          </div>
        </section>
      </div>

      {/* ─── Close: forest band ─────────────────────────────────── */}
      <section className="stage mt-[72px] bg-forest py-14 md:mt-[112px] md:py-20">
        <div className={`${WRAP} grid grid-cols-1 gap-11 md:grid-cols-2 md:gap-14`}>
          <div>
            <p className="text-[14px] font-semibold text-note">Sunday dispatch</p>
            <h2 className="mt-2 font-display text-[30px] font-semibold leading-[1.1] tracking-[-0.02em] text-cream md:text-[36px]">
              One email each Sunday.
            </h2>
            <p className="mb-[22px] mt-2.5 max-w-[36ch] text-cream-soft">
              The new video, the real numbers behind what shipped, and any new kit I release.
            </p>
            <NewsletterForm tone="dark" section="home_close" />
          </div>
          <div className="md:border-l md:border-cream/[0.12] md:pl-14">
            <p className="text-[14px] font-semibold text-note">Work together</p>
            <h2 className="mt-2 font-display text-[30px] font-semibold leading-[1.1] tracking-[-0.02em] text-cream md:text-[36px]">
              Or talk to me directly.
            </h2>
            <p className="mb-[22px] mt-2.5 max-w-[38ch] text-cream-soft">
              Building a product, or need an engineer who owns both the app and the cloud? Twenty
              minutes, straight answers.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/book"
                className={BTN_CREAM}
                onClick={track('close_book_call', '/book', 'close')}
              >
                Book a 20-minute intro call
              </Link>
              <Link
                href="/free/teardown"
                onClick={track('close_free_teardown', '/free/teardown', 'close')}
                className="focus-ring inline-flex min-h-[44px] items-center text-[15px] font-medium text-cream underline decoration-cream/40 underline-offset-[5px] hover:text-cream hover:decoration-cream"
              >
                Or claim a free teardown →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
