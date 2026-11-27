import Link from '@/components/Link'
import CalEmbed from '@/components/CalEmbed'
import siteMetadata from '@/data/siteMetadata'
import { genPageMetadata } from 'app/seo'
import { BTN_CREAM, CARD, PageHead, TEXT_LINK, WRAP } from '@/components/ui'

export const metadata = genPageMetadata({
  title: 'Book a call',
  description:
    'Book a 20-minute intro call with Ahmed Mannai for a 0-to-1 Flutter + Supabase build, cloud and performance hardening, or a technical architecture check.',
})

const TRACKS = [
  {
    eyebrow: '0 → 1 product build',
    title: 'Take a Flutter + Supabase app to the App Store',
    body: 'Scope, architecture, server-verified paywalls, and shipping clean through App Review without burning months on rework.',
  },
  {
    eyebrow: 'Cloud & performance',
    title: 'Harden AWS, GCP, Azure or a live mobile app',
    body: 'Terraform IaC, keyless CI/CD, verified Postgres backups, load testing, and cutting production crashes before traffic spikes.',
  },
  {
    eyebrow: 'Compare notes',
    title: 'Second pair of eyes on your stack or launch',
    body: 'A candid technical conversation on Flutter, Supabase RLS, App Store rejections, or building products in public.',
  },
]

const AGENDA = [
  ['Minutes 0–5', 'You walk me through what you are building or what is breaking.'],
  ['Minutes 5–15', 'I give you an honest technical diagnosis and the order I would tackle it.'],
  [
    'Minutes 15–20',
    'If working together makes sense, we outline scope. If not, you leave with a clear plan.',
  ],
]

export default function Book() {
  const calLink = siteMetadata.calLink

  return (
    <div className={`${WRAP} pb-[72px] md:pb-[112px]`}>
      <PageHead
        title="Let's talk for 20 minutes."
        sub="Tell me what you're building or trying to fix. You'll leave with a straight technical answer — whether we work together or not."
      />

      {/* 3 clear engagement tracks */}
      <div className="mb-10 grid grid-cols-1 gap-4 md:mb-12 md:grid-cols-3">
        {TRACKS.map((t) => (
          <div key={t.eyebrow} className={`${CARD} p-5 md:p-6`}>
            <p className="text-[14px] font-semibold text-green">{t.eyebrow}</p>
            <h2 className="mt-1.5 font-display text-[20px] font-semibold leading-[1.2] tracking-[-0.015em] text-ink">
              {t.title}
            </h2>
            <p className="mt-2 text-[15px] leading-[1.55] text-soft">{t.body}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 items-start gap-x-12 gap-y-10 lg:grid-cols-[340px_minmax(0,1fr)]">
        <div className="space-y-8">
          <div>
            <h2 className="text-[15px] font-semibold text-soft">How the 20 minutes go</h2>
            <ul className="mt-3 border-t border-line">
              {AGENDA.map(([when, what]) => (
                <li key={when} className="border-b border-line py-4">
                  <b className="block font-display text-[17px] font-semibold tracking-[-0.01em] text-ink">
                    {when}
                  </b>
                  <span className="mt-1 block text-[15px] leading-[1.5] text-body">{what}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Async low-friction bridge */}
          <div className="stage rounded-card border border-cream/[0.08] bg-forest p-6 shadow-[0_24px_48px_-26px_rgba(20,32,27,.55)]">
            <p className="font-hand text-[22px] leading-[1.05] text-note">not ready for a call?</p>
            <h3 className="mt-1.5 font-display text-[22px] font-semibold leading-[1.15] tracking-[-0.015em] text-cream">
              Start with a free 10-minute Loom teardown.
            </h3>
            <p className="mt-2 text-[15px] leading-[1.5] text-cream-soft">
              Five spots a month. Send your repo, cloud setup, or App Store rejection and I&rsquo;ll
              send back a short video with the top three fixes.
            </p>
            <Link href="/free/teardown" className={`${BTN_CREAM} mt-5 w-full text-[16px]`}>
              Claim a free teardown
            </Link>
          </div>

          <p className="text-[15px] text-soft">
            Rather write?{' '}
            <Link href={`mailto:${siteMetadata.email}`} className={`${TEXT_LINK} min-h-0`}>
              Email me
            </Link>{' '}
            and I&rsquo;ll answer within a day.
          </p>
        </div>

        <div id="schedule" className={`${CARD} relative isolate z-0 scroll-mt-24 overflow-hidden`}>
          {calLink ? (
            <>
              <CalEmbed calLink={calLink} />
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line bg-mist/60 px-6 py-4 text-[14px] text-soft">
                <span>Calendar blocked or not loading?</span>
                <div className="flex flex-wrap items-center gap-4">
                  <Link
                    href={`https://cal.com/${calLink}`}
                    className="focus-ring font-medium text-green underline decoration-green/35 underline-offset-[4px] hover:text-green-hover"
                  >
                    Open Cal.com directly ↗
                  </Link>
                  <Link
                    href={`mailto:${siteMetadata.email}?subject=20-minute%20intro%20call`}
                    className="focus-ring font-medium text-green underline decoration-green/35 underline-offset-[4px] hover:text-green-hover"
                  >
                    Email me
                  </Link>
                </div>
              </div>
            </>
          ) : (
            <div className="px-6 py-10 md:px-10 md:py-14">
              <p className="text-[14px] font-semibold text-green">Direct booking</p>
              <h2 className="mt-2 font-display text-[26px] font-semibold tracking-[-0.02em] text-ink">
                The calendar embed isn&rsquo;t connected yet.
              </h2>
              <p className="mt-3 max-w-[48ch] text-body">
                Email me with two or three times that suit you and a line on what you&rsquo;re
                building — I&rsquo;ll confirm a slot within a day.
              </p>
              <Link
                href={`mailto:${siteMetadata.email}?subject=20-minute%20intro%20call`}
                className={`${TEXT_LINK} mt-4`}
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
