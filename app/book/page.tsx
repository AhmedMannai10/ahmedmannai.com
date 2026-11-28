import { ArrowRight, ArrowUpRight } from '@/components/Icons'
import Link from '@/components/Link'
import CalEmbed from '@/components/CalEmbed'
import siteMetadata from '@/data/siteMetadata'
import { genPageMetadata } from 'app/seo'
import { BTN_CREAM, CARD, PageHead, TEXT_LINK, WRAP } from '@/components/ui'

export const metadata = genPageMetadata({
  title: 'Book a call',
  description:
    'Book a 20-minute intro call with Ahmed Mannai for a 0-to-1 Flutter + Supabase build, cloud and performance hardening, or an architecture check.',
})

const TRACKS = [
  {
    eyebrow: '0 → 1 build',
    title: 'Flutter + Supabase to App Store',
  },
  {
    eyebrow: 'Cloud & perf',
    title: 'Terraform, load & crash fixes',
  },
  {
    eyebrow: 'Second pair of eyes',
    title: 'Stack review or App Review',
  },
]

const AGENDA = [
  ['0–5 min', 'What you are building or fixing.'],
  ['5–15 min', 'Straight technical diagnosis.'],
  ['15–20 min', 'Next steps — either way.'],
]

export default function Book() {
  const calLink = siteMetadata.calLink

  return (
    <div className={`${WRAP} pb-[72px] md:pb-[104px]`}>
      <PageHead
        title="20-minute intro call."
        sub="Tell me what you're building. Leave with a straight answer."
      />

      <div className="mb-8 grid grid-cols-1 gap-3.5 md:mb-10 md:grid-cols-3">
        {TRACKS.map((t) => (
          <div key={t.eyebrow} className={`${CARD} px-5 py-4`}>
            <p className="text-[15px] font-medium text-green">{t.eyebrow}</p>
            <h2 className="mt-1 font-display text-[19px] font-semibold leading-[1.2] tracking-[-0.015em] text-ink">
              {t.title}
            </h2>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 items-start gap-x-12 gap-y-8 lg:grid-cols-[320px_minmax(0,1fr)]">
        <div className="space-y-7">
          <div>
            <h2 className="text-[15px] font-semibold text-soft">The 20 minutes</h2>
            <ul className="mt-2.5 border-t border-line">
              {AGENDA.map(([when, what]) => (
                <li
                  key={when}
                  className="flex items-baseline justify-between gap-4 border-b border-line py-3.5 text-[15px]"
                >
                  <b className="shrink-0 font-display text-[16px] font-semibold tabular-nums text-ink">
                    {when}
                  </b>
                  <span className="text-right text-body">{what}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="stage rounded-card border border-cream/[0.08] bg-forest p-6 shadow-[inset_0_1px_0_rgba(255,255,255,.08),0_24px_48px_-26px_rgba(20,32,27,.55)]">
            <p className="font-hand text-[22px] leading-[1.05] text-note">skip the call?</p>
            <h3 className="mt-1.5 font-display text-[21px] font-semibold leading-[1.15] tracking-[-0.015em] text-cream">
              Free 10-min Loom teardown.
            </h3>
            <p className="mt-2 text-[15px] text-cream-soft">
              5 spots/month. Top 3 fixes on video, no pitch.
            </p>
            <Link
              href="/free/teardown"
              className={`${BTN_CREAM} group mt-5 w-full gap-1.5 text-[16px]`}
            >
              <span>Claim a free spot</span>
              <ArrowRight
                size={15}
                className="transition-transform duration-150 ease-out group-hover:translate-x-0.5"
              />
            </Link>
          </div>

          <p className="text-[15px] text-soft">
            Rather write?{' '}
            <Link href={`mailto:${siteMetadata.email}`} className={`${TEXT_LINK} min-h-0`}>
              Email me
            </Link>
            .
          </p>
        </div>

        <div id="schedule" className={`${CARD} relative isolate z-0 scroll-mt-24 overflow-hidden`}>
          {calLink ? (
            <>
              <CalEmbed calLink={calLink} />
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line bg-mist/60 px-6 py-2.5 text-[15px] text-soft">
                <span>Calendar not loading?</span>
                <div className="flex flex-wrap items-center gap-4">
                  <Link
                    href={`https://cal.com/${calLink}`}
                    className="focus-ring inline-flex min-h-[44px] items-center gap-1 font-medium text-green underline decoration-green/35 underline-offset-[4px] transition-[color,text-decoration-color] duration-150 ease-out hover:text-green-hover hover:decoration-green"
                  >
                    <span>Open Cal.com</span>
                    <ArrowUpRight size={14} />
                  </Link>
                  <Link
                    href={`mailto:${siteMetadata.email}?subject=20-minute%20intro%20call`}
                    className="focus-ring inline-flex min-h-[44px] items-center font-medium text-green underline decoration-green/35 underline-offset-[4px] transition-[color,text-decoration-color] duration-150 ease-out hover:text-green-hover hover:decoration-green"
                  >
                    Email me
                  </Link>
                </div>
              </div>
            </>
          ) : (
            <div className="px-6 py-10 md:px-10 md:py-14">
              <h2 className="font-display text-[24px] font-semibold tracking-[-0.02em] text-ink">
                Email me to book.
              </h2>
              <p className="mt-2 text-body">Send two times that work — I reply within a day.</p>
              <Link
                href={`mailto:${siteMetadata.email}?subject=20-minute%20intro%20call`}
                className={`${TEXT_LINK} mt-3`}
              >
                {siteMetadata.email} →
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
