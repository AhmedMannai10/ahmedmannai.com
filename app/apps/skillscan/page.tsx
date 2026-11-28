import Image from 'next/image'
import Link from '@/components/Link'
import { genPageMetadata } from 'app/seo'
import {
  BTN_PRIMARY,
  CloseBand,
  Crumb,
  H2,
  StatusPill,
  TEXT_LINK,
  WRAP,
  fmtDay,
} from '@/components/ui'

// The only case study on the site (brief, Nov 21). Copy and numbers are the
// approved mock: marketing/site/directions/page-case-skillscan.html. Numbers
// come from App Store Connect and PostHog as of Nov 17, 2026.

export const metadata = genPageMetadata({
  title: 'SkillScan case study',
  description:
    'SkillScan: an AI that judges a planche hold by the gymnastics rulebook. What I built, what failed, and where it stands, with every number.',
})

const APP_STORE =
  'https://apps.apple.com/app/apple-store/id6798774491?pt=129245981&ct=ahmedmannai&mt=8'
const VIDEO = { id: 'r4FWame3Gzw', date: '2026-11-20' }
const SHOTS = '/static/images/skillscan'
const SHOT = { width: 1284, height: 2778 }

const facts = [
  ['Role', 'Solo founder'],
  ['Built', 'Jul 10 to Sep 4, 2026'],
  ['Stack', 'Flutter, FastAPI, MediaPipe'],
  ['Status, Nov 17', 'Live, 0 paying users'],
]

const toc = [
  ['what', 'What it is'],
  ['built', 'What I built'],
  ['failed', 'What failed'],
  ['now', 'Where it stands'],
  ['differently', "What I'd change"],
]

const stack = [
  ['App', 'Flutter, iOS 15 and up'],
  ['Pose and scoring', 'MediaPipe PoseLandmarker, a 2,433-line scorer'],
  ['Backend', 'FastAPI on Fly.io, scale to zero'],
  ['Data and auth', 'Supabase, Postgres, Edge Functions'],
  ['Payments', 'RevenueCat and Apple in-app purchase'],
  ['Analytics', 'PostHog EU, Crashlytics'],
]

const gallery = [
  ['01-result-card.png', 'Result card'],
  ['02-file-trend-chart.png', 'Trend over time'],
  ['03-before-after.png', 'Before and after'],
  ['04-declare-tier.png', 'Declare your tier'],
  ['05-first-run-home.png', 'First run'],
  ['06-paywall.png', 'Upgrade'],
]

const nums = [
  ['97 to 100%', 'pose detection on fully horizontal planche clips'],
  ['2,587', 'automated tests in the app by Oct 16'],
  ['4 releases', 'between Sep 4 and Oct 31'],
]

const fails = [
  [
    'Aug 7',
    "The score couldn't tell elite from beginner",
    "A world-class hold scored 77. A beginner's bent-arm attempt scored 68. A score that close is worse than none, so I deleted it.",
  ],
  [
    'Aug 8',
    'Six TikToks, 300 to 480 views each',
    'The bar was one post over 10,000. The product never appeared on screen in any of them.',
  ],
  [
    'Oct 17',
    'Four App Store rejections',
    "Two for 1.0, two for 1.2.0. One was a 2.4-pixel overflow in the iPad window that my tests' font hid.",
  ],
  [
    'Oct 24',
    'Posting from Tunisia reaches Tunisia',
    'An ad got 7,121 views. 99.5% of them were in Tunisia, which is not who the app is for.',
  ],
]

const ledger: [string, string, string?][] = [
  ['Sep 4', '1.0 live on the App Store, after two rejections'],
  ['Oct 24', 'Ranked #30 for "planche" in US App Store search', '#137 on Sep 26'],
  ['Nov 6', 'Available in all 27 EU countries, after three months invisible there'],
  ['Nov 6', '6 outside users since Sep 1, 1 outside scan'],
  ['Nov 17', '0 paying users. A 30-day outreach run decides what happens next, on Dec 18'],
]

const lessons = [
  ['Do the funnel maths the day I set the revenue bar.', 'Not ten days before it reads.'],
  [
    'Test the channel before the code.',
    'Pose estimation was settled in one session. Reaching buyers was never settled.',
  ],
  [
    'Count real people before calling it a market verdict.',
    'About 8 outside users is not a test. Zero payers is what a working funnel shows at that size too.',
  ],
]

const P = 'mt-4 max-w-[62ch] text-[18px] leading-[1.6] text-body'
const CHAP = 'scroll-mt-24 pt-14 first:pt-0 md:pt-[72px]'

export default function SkillScanCase() {
  return (
    <>
      <div className={WRAP}>
        <Crumb parent="Work" href="/apps" here="SkillScan" />

        {/* ─── Hero ─────────────────────────────────────────────── */}
        <section className="grid grid-cols-1 items-center gap-9 pb-10 pt-7 md:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] md:gap-14 md:pb-14 md:pt-10">
          <div>
            <StatusPill status="live" label="Live on the App Store" />
            <h1 className="mt-4 font-display text-[48px] font-semibold leading-[1] tracking-[-0.035em] text-ink [font-optical-sizing:auto] md:text-[76px]">
              SkillScan
            </h1>
            <p className="mt-4 max-w-[26ch] text-[21px] leading-[1.35] text-soft md:text-[25px]">
              AI that judges a planche hold by the gymnastics rulebook, down to the second.
            </p>
            <div className="mt-7 flex flex-col items-stretch gap-2.5 sm:flex-row sm:items-center sm:gap-6">
              <Link href={APP_STORE} className={BTN_PRIMARY}>
                Get it on the App Store
              </Link>
              <a
                href="#video"
                className={`${TEXT_LINK} justify-center gap-2 transition-[transform,color,text-decoration-color] duration-150 ease-out motion-safe:active:scale-[0.98]`}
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
                Watch the story
              </a>
            </div>
          </div>

          <div className="stage relative flex h-[340px] items-start justify-center overflow-hidden rounded-tile border border-cream/[0.08] bg-forest px-4 pt-12 shadow-[inset_0_1px_0_rgba(255,255,255,.08),0_30px_60px_-32px_rgba(20,32,27,.55)] md:h-[520px] md:pt-[72px]">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-5 top-4 z-10 rotate-3 text-right font-hand text-[24px] leading-[1.05] text-note md:right-8 md:top-7 md:text-[27px]"
            >
              0 paying users.
              <br />
              still live.
            </span>
            <Image
              src={`${SHOTS}/02-file-trend-chart.png`}
              alt="SkillScan trend over time"
              {...SHOT}
              sizes="220px"
              className="screen mt-10 w-[132px] md:mt-14 md:w-[212px]"
            />
            <Image
              src={`${SHOTS}/01-result-card.png`}
              alt="SkillScan result card: seconds held and seconds clean"
              {...SHOT}
              sizes="250px"
              priority
              className="screen relative z-[2] -mx-7 w-[150px] md:-mx-10 md:w-[244px]"
            />
            <Image
              src={`${SHOTS}/03-before-after.png`}
              alt="SkillScan before and after"
              {...SHOT}
              sizes="220px"
              className="screen mt-10 w-[132px] md:mt-14 md:w-[212px]"
            />
          </div>
        </section>

        {/* ─── Facts ────────────────────────────────────────────── */}
        <dl className="grid grid-cols-2 gap-x-6 gap-y-6 border-y border-line py-7 md:grid-cols-4 md:py-9">
          {facts.map(([k, v]) => (
            <div key={k}>
              <dt className="text-[15px] text-soft">{k}</dt>
              <dd className="mt-1 font-display text-[19px] font-semibold tabular-nums leading-[1.25] tracking-[-0.01em] text-ink md:text-[21px]">
                {v}
              </dd>
            </div>
          ))}
        </dl>

        {/* ─── Story ────────────────────────────────────────────── */}
        <div className="grid grid-cols-1 gap-x-16 pt-12 md:grid-cols-[180px_minmax(0,1fr)] md:pt-[72px]">
          <nav aria-label="On this page" className="hidden md:block">
            <ul className="sticky top-24 border-l border-line">
              {toc.map(([id, label]) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className="focus-ring -ml-px block border-l border-transparent py-2.5 pl-4 text-[15px] text-soft transition-colors duration-150 ease-out hover:border-green hover:text-ink"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <article className="min-w-0 max-w-[760px]">
            <section id="what" className={CHAP}>
              <h2 className={H2}>What it is</h2>
              <p className={P}>
                You film a planche on your phone. SkillScan tells you two numbers:{' '}
                <b className="font-semibold text-ink">how long you held it</b>, and{' '}
                <b className="font-semibold text-ink">how many of those seconds met the standard</b>{' '}
                in the FIG Code of Points for the tier you declared.
              </p>
              <p className={P}>
                It started as a 0 to 100 form score. I deleted it in August, when an audit showed it
                couldn&rsquo;t tell an elite hold from a beginner&rsquo;s. What&rsquo;s left is an
                instrument, not a judge.
              </p>
            </section>

            <section id="built" className={CHAP}>
              <h2 className={H2}>What I built</h2>
              <p className={P}>
                All of it, alone: the Flutter app, the scoring engine, the backend, payments, App
                Store review, the landing page. Much of the code was written by coding agents from
                plans I wrote and reviewed.
              </p>
              <dl className="mt-7 border-t border-line">
                {stack.map(([k, v]) => (
                  <div
                    key={k}
                    className="grid grid-cols-1 gap-x-6 border-b border-line py-3.5 sm:grid-cols-[180px_1fr]"
                  >
                    <dt className="text-[15px] text-soft sm:pt-0.5">{k}</dt>
                    <dd className="text-ink">{v}</dd>
                  </div>
                ))}
              </dl>
            </section>

            {/* Gallery: six real screens on a forest stage, scrolls sideways */}
            <div className="stage mt-12 overflow-hidden rounded-tile border border-cream/[0.08] bg-forest shadow-[inset_0_1px_0_rgba(255,255,255,.08),0_30px_60px_-32px_rgba(20,32,27,.55)] md:mt-16">
              <div
                aria-label="SkillScan screens"
                className="flex snap-x gap-6 overflow-x-auto px-6 pb-8 pt-7 md:gap-8 md:px-9 md:pb-10 md:pt-9"
              >
                {gallery.map(([file, caption]) => (
                  <figure key={file} className="w-[168px] shrink-0 snap-start md:w-[204px]">
                    <figcaption className="mb-3 text-[15px] font-medium text-cream-soft">
                      {caption}
                    </figcaption>
                    <Image
                      src={`${SHOTS}/${file}`}
                      alt={`SkillScan screen: ${caption}`}
                      {...SHOT}
                      sizes="204px"
                      className="screen w-full"
                    />
                  </figure>
                ))}
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3 md:mt-12">
              {nums.map(([n, label]) => (
                <div key={n} className="border-t-2 border-ink pt-3.5">
                  <b className="block font-display text-[30px] font-semibold tabular-nums leading-[1.1] tracking-[-0.02em] text-ink md:text-[34px]">
                    {n}
                  </b>
                  <span className="mt-1 block text-[15px] leading-[1.4] text-soft">{label}</span>
                </div>
              ))}
            </div>

            <section id="failed" className={CHAP}>
              <h2 className={H2}>What failed</h2>
              <p className={P}>The code worked. Almost everything around it didn&rsquo;t.</p>

              <div className="stage mt-7 rounded-tile border border-cream/[0.08] bg-forest px-6 py-8 shadow-[inset_0_1px_0_rgba(255,255,255,.08),0_30px_60px_-32px_rgba(20,32,27,.55)] md:px-10 md:py-11">
                <p className="text-[15px] text-cream-soft">
                  The go or no-go test I set myself, read on Sep 13
                </p>
                <h3 className="mt-3 font-display text-[30px] font-semibold leading-[1.12] tracking-[-0.025em] text-cream md:text-[42px]">
                  Expected{' '}
                  <span className="relative inline-block font-hand text-[1.25em] leading-none text-note">
                    10
                    <svg
                      viewBox="0 0 60 20"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                      className="hand-mark pointer-events-none absolute -left-[12%] top-[38%] h-[0.4em] w-[124%] overflow-visible fill-none stroke-note [stroke-linecap:round] [stroke-width:3]"
                    >
                      <path d="M2 14C18 8 40 6 58 4" />
                    </svg>
                  </span>{' '}
                  paying subscribers. Got 0.
                </h3>
                <p className="mt-4 max-w-[56ch] text-cream-soft">
                  I never did the funnel maths when I set the bar. At generous rates, 10 subscribers
                  needed about 360 personal messages. I never sent them at that volume.
                </p>
              </div>

              <div className="mt-4">
                {fails.map(([when, title, body]) => (
                  <div
                    key={title}
                    className="grid grid-cols-1 gap-x-6 gap-y-1 border-b border-line py-6 sm:grid-cols-[84px_1fr]"
                  >
                    <p className="text-[15px] text-soft sm:pt-1">{when}</p>
                    <div>
                      <h3 className="font-display text-[21px] font-semibold leading-[1.25] tracking-[-0.01em] text-ink">
                        {title}
                      </h3>
                      <p className="mt-1.5 max-w-[58ch] text-body">{body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section id="now" className={CHAP}>
              <h2 className={H2}>Where it stands</h2>
              <ol className="mt-7">
                {ledger.map(([when, what, aside], i) => {
                  const last = i === ledger.length - 1
                  return (
                    <li key={what} className="grid grid-cols-[14px_1fr] gap-x-6">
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
                            last ? 'border-green bg-green' : 'border-line-strong bg-mist'
                          }`}
                        />
                      </div>
                      <div className={last ? '' : 'pb-7'}>
                        <p className="text-[15px] text-soft">{when}</p>
                        <p
                          className={`mt-0.5 max-w-[56ch] text-[18px] ${last ? 'font-semibold text-ink' : 'text-ink'}`}
                        >
                          {what}
                          {aside && <span className="text-soft"> ({aside})</span>}
                        </p>
                      </div>
                    </li>
                  )
                })}
              </ol>
              <p className="mt-7 text-[15px] text-soft">
                Numbers from App Store Connect and PostHog, as of Nov 17, 2026.
              </p>
            </section>

            <section id="differently" className={CHAP}>
              <h2 className={H2}>What I&rsquo;d do differently</h2>
              <ul className="mt-6 border-t border-line">
                {lessons.map(([title, body]) => (
                  <li key={title} className="border-b border-line py-6">
                    <h3 className="max-w-[34ch] font-display text-[23px] font-semibold leading-[1.2] tracking-[-0.015em] text-ink md:text-[26px]">
                      {title}
                    </h3>
                    <p className="mt-2 max-w-[58ch] text-body">{body}</p>
                  </li>
                ))}
              </ul>
            </section>

            <section id="video" className={CHAP}>
              <h2 className={H2}>Watch the story</h2>
              <Link
                href={`https://www.youtube.com/watch?v=${VIDEO.id}`}
                className="focus-ring group mt-7 block rounded-card text-inherit transition-transform duration-150 ease-out [-webkit-tap-highlight-color:transparent] motion-safe:active:scale-[0.99]"
              >
                <div className="relative">
                  <Image
                    src={`https://img.youtube.com/vi/${VIDEO.id}/maxresdefault.jpg`}
                    alt=""
                    width={1280}
                    height={720}
                    sizes="(min-width: 768px) 760px, 100vw"
                    className="aspect-video w-full rounded-card object-cover shadow-[0_24px_44px_-24px_rgba(18,32,26,.35)] ring-1 ring-inset ring-ink/[0.08]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-forest/90 px-4 py-2 text-[14px] font-medium text-cream ring-1 ring-cream/[0.14] backdrop-blur-md transition-[transform,background-color] duration-150 ease-out group-hover:bg-forest motion-safe:group-hover:scale-[1.03]"
                  >
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
                      <path d="M2.5 1.5v9l8-4.5-8-4.5z" />
                    </svg>
                    Watch on YouTube
                  </span>
                </div>
                <b className="mt-3.5 block font-display text-[21px] font-semibold leading-[1.25] tracking-[-0.01em] text-ink transition-colors duration-150 ease-out group-hover:text-green">
                  My App Failed: 3 Months of Building, 0 Paying Users
                </b>
                <span className="text-[15px] text-soft">{fmtDay(VIDEO.date)} on YouTube</span>
              </Link>
            </section>

            <nav
              aria-label="More work"
              className="mt-14 grid grid-cols-1 gap-3.5 sm:grid-cols-2 md:mt-[72px]"
            >
              <Link
                href="/apps"
                className="focus-ring group rounded-card border border-line-strong bg-mist-hi px-6 py-5 shadow-[inset_0_1px_0_rgba(255,255,255,.75),0_1px_2px_rgba(18,32,26,.04)] transition-[transform,border-color] duration-150 ease-out [-webkit-tap-highlight-color:transparent] hover:border-ink motion-safe:active:scale-[0.99]"
              >
                <small className="block text-[15px] text-soft">Back to</small>
                <b className="font-display text-[21px] font-semibold text-ink transition-colors duration-150 ease-out group-hover:text-green">
                  ← All work
                </b>
              </Link>
              <Link
                href="https://tannya.app"
                className="focus-ring group rounded-card border border-line-strong bg-mist-hi px-6 py-5 shadow-[inset_0_1px_0_rgba(255,255,255,.75),0_1px_2px_rgba(18,32,26,.04)] transition-[transform,border-color] duration-150 ease-out [-webkit-tap-highlight-color:transparent] hover:border-ink motion-safe:active:scale-[0.99] sm:text-right"
              >
                <small className="block text-[15px] text-soft">Building now</small>
                <b className="font-display text-[21px] font-semibold text-ink transition-colors duration-150 ease-out group-hover:text-green">
                  Tannya ↗
                </b>
              </Link>
            </nav>
          </article>
        </div>
      </div>
      <CloseBand section="skillscan" />
    </>
  )
}
