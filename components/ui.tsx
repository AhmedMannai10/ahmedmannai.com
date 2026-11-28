import { CSSProperties, ReactNode } from 'react'
import { ArrowRight } from '@/components/Icons'
import Link from '@/components/Link'
import NewsletterForm from '@/components/NewsletterForm'
import { STATUS_DOT, type Status } from '@/data/homeData'

/* Shared pieces of the green set, for every page that is not the homepage.
   The homepage (app/Main.tsx) carries its own copies of the same classes. */

export const WRAP = 'mx-auto w-full max-w-wrap px-5 md:px-6'
export const READ = 'mx-auto w-full max-w-[880px]'
export const SECTION = 'pt-[64px] md:pt-[96px]'

export const BTN_PRIMARY =
  'focus-ring inline-flex min-h-[48px] items-center justify-center rounded-full bg-forest px-[26px] text-[17px] font-medium text-cream shadow-[inset_0_1px_0_rgba(255,255,255,.1),0_1px_2px_rgba(20,32,27,.4),0_12px_22px_-12px_rgba(20,32,27,.6)] transition-[transform,background-color,color,box-shadow] duration-150 ease-out [-webkit-tap-highlight-color:transparent] hover:bg-forest-hi hover:text-cream motion-safe:active:scale-[0.97]'
export const BTN_QUIET =
  'focus-ring inline-flex min-h-[44px] items-center rounded-full border border-line-strong bg-mist-hi px-4 text-[15px] font-semibold text-green transition-[transform,border-color,color,background-color] duration-150 ease-out [-webkit-tap-highlight-color:transparent] hover:border-ink hover:text-green-hover motion-safe:active:scale-[0.97]'
export const BTN_CREAM =
  'focus-ring-dark inline-flex min-h-[48px] items-center justify-center rounded-full bg-cream px-[26px] text-[17px] font-medium text-forest shadow-[0_12px_28px_-14px_rgba(8,14,11,.7)] transition-[transform,background-color,color,box-shadow] duration-150 ease-out [-webkit-tap-highlight-color:transparent] hover:bg-white hover:text-forest motion-safe:active:scale-[0.97]'
export const TEXT_LINK =
  'focus-ring inline-flex min-h-[44px] items-center font-medium text-green underline decoration-green/35 underline-offset-[5px] transition-[color,text-decoration-color] duration-150 ease-out hover:text-green-hover hover:decoration-green'
export const CARD =
  'rounded-card border border-ink/[0.08] bg-mist-hi shadow-[inset_0_1px_0_rgba(255,255,255,.75),0_1px_2px_rgba(18,32,26,.04),0_14px_30px_-22px_rgba(18,32,26,.18)]'
export const H2 =
  'font-display text-[28px] font-semibold leading-[1.1] tracking-[-0.025em] text-ink md:text-[36px]'

// "13 Sep 2026". Built by hand: en-GB writes "Sept".
export const fmtDay = (d: string) => {
  const date = new Date(d)
  const month = date.toLocaleDateString('en-US', { month: 'short', timeZone: 'UTC' })
  return `${date.getUTCDate()} ${month} ${date.getUTCFullYear()}`
}
// en-US: "Sep 2026" (en-GB writes "Sept")
export const fmtMonth = (d: string) =>
  new Date(d).toLocaleDateString('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' })

/** Page opening: a left-aligned title and one line under it. */
export function PageHead({
  title,
  sub,
  children,
}: {
  title: string
  sub?: ReactNode
  children?: ReactNode
}) {
  return (
    <header className="pb-9 pt-10 md:pb-14 md:pt-[72px]">
      <h1 className="max-w-[16ch] font-display text-[40px] font-semibold leading-[1.04] tracking-[-0.03em] text-ink [font-optical-sizing:auto] md:text-[64px]">
        {title}
      </h1>
      {sub && (
        <p className="mt-4 max-w-[46ch] text-[19px] leading-[1.4] text-soft md:mt-5 md:text-[22px]">
          {sub}
        </p>
      )}
      {children}
    </header>
  )
}

export function Crumb({ parent, href, here }: { parent: string; href: string; here: string }) {
  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-2 pt-6 text-[15px] text-soft">
      <Link
        href={href}
        className="focus-ring -my-3 inline-flex min-h-[44px] items-center py-3 font-medium text-green underline decoration-green/30 underline-offset-[4px] transition-[color,text-decoration-color] duration-150 ease-out hover:text-green-hover hover:decoration-green"
      >
        {parent}
      </Link>
      <span aria-hidden="true" className="text-faint">
        /
      </span>
      <span className="truncate">{here}</span>
    </nav>
  )
}

/** Status label. `tone="dark"` sits on the forest stages. */
export function StatusPill({
  status,
  label,
  tone = 'light',
}: {
  status: Status
  label: string
  tone?: 'light' | 'dark'
}) {
  return (
    <span
      className={`status-dot inline-flex items-center gap-[7px] whitespace-nowrap rounded-full border py-[5px] pl-2.5 pr-3 text-[13px] font-semibold leading-[1.2] tracking-[0.01em] ${
        tone === 'dark'
          ? 'glass-pill border-cream/[0.16] bg-cream/[0.09] text-cream'
          : 'border-line-strong bg-mist-hi text-ink'
      }`}
      style={{ '--dot': STATUS_DOT[status] } as CSSProperties}
    >
      {label}
    </span>
  )
}

/** The forest closing band: the Sunday email beside the intro call + teardown bridge. */
export function CloseBand({ section }: { section: string }) {
  return (
    <section className="stage mt-[72px] bg-forest py-14 md:mt-[104px] md:py-16">
      <div className={`${WRAP} grid grid-cols-1 gap-11 md:grid-cols-2 md:gap-14`}>
        <div>
          <h2 className="font-display text-[30px] font-semibold leading-[1.1] tracking-[-0.02em] text-cream md:text-[36px]">
            One email each Sunday.
          </h2>
          <p className="mb-5 mt-2 max-w-[34ch] text-cream-soft">
            The new video and the real numbers behind it.
          </p>
          <NewsletterForm tone="dark" section={`${section}_close`} />
        </div>
        <div className="md:border-l md:border-cream/[0.12] md:pl-14">
          <h2 className="font-display text-[30px] font-semibold leading-[1.1] tracking-[-0.02em] text-cream md:text-[36px]">
            Or talk to me.
          </h2>
          <p className="mb-5 mt-2 max-w-[34ch] text-cream-soft">
            App, cloud, or both. Twenty minutes.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/book" className={BTN_CREAM}>
              Book a 20-min call
            </Link>
            <Link
              href="/free/teardown"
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
  )
}
