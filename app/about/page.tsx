import Image from 'next/image'
import { CSSProperties } from 'react'
import { ArrowRight, ArrowUpRight } from '@/components/Icons'
import Link from '@/components/Link'
import { genPageMetadata } from 'app/seo'
import siteMetadata from '@/data/siteMetadata'
import { portrait, portraitGlow, roles, skills } from '@/data/homeData'
import { BTN_PRIMARY, CloseBand, H2, SECTION, TEXT_LINK, WRAP } from '@/components/ui'

export const metadata = genPageMetadata({
  title: 'About',
  description:
    'Ahmed Mannai is a product engineer and founder. Five years of shipping mobile apps, cloud on GCP, Azure and AWS, and his own products built in public.',
})

const P = 'mt-4 max-w-[60ch] text-[18px] leading-[1.6] text-body'

const elsewhere = [
  ['YouTube', siteMetadata.youtube, 'A new video every Sunday'],
  ['X', siteMetadata.x, 'What I shipped today'],
  ['LinkedIn', siteMetadata.linkedin, 'The formal version'],
  ['GitHub', siteMetadata.github, 'The open-source parts'],
].filter(([, href]) => href)

export default function About() {
  return (
    <>
      <div className={WRAP}>
        {/* ─── Opening ──────────────────────────────────────────── */}
        <section className="grid grid-cols-1 items-start gap-9 pb-4 pt-10 md:grid-cols-[minmax(0,1fr)_340px] md:gap-16 md:pt-[72px]">
          <div>
            <h1 className="max-w-[14ch] font-display text-[40px] font-semibold leading-[1.04] tracking-[-0.03em] text-ink [font-optical-sizing:auto] md:text-[64px]">
              I build the app and the cloud it lives on.
            </h1>
            <p className={`${P} md:mt-7`}>
              I&rsquo;m Ahmed, a product engineer and founder. I take a product from an empty repo
              to the App Store, and I run the infrastructure behind it once it&rsquo;s live.
            </p>
            <p className={P}>
              Over five years I&rsquo;ve built more than ten mobile apps and shipped five, some for
              clients and some of my own. In my day job at 1MoreThing Ventures I own deploys and
              cloud for several products across GCP, Azure and AWS. Before that I spent 21 months at
              QimInfo as a performance consultant, load-testing checkouts and cutting crash rates.
            </p>
            <p className={P}>
              I also build my own products in public. SkillScan is live on the App Store. TanBase is
              on sale. Tannya is what I&rsquo;m building now with my co-founder. Every Sunday I
              publish a video about the week with the real numbers, including the ones that hurt.
            </p>
            <p className={P}>Away from the keyboard I&rsquo;m usually on a football pitch.</p>
            <div className="mt-8 flex flex-col items-stretch gap-2.5 sm:flex-row sm:items-center sm:gap-6">
              <Link href="/book" className={BTN_PRIMARY}>
                Book a 20-minute intro call
              </Link>
              <Link href="/apps" className={`${TEXT_LINK} group justify-center gap-1.5`}>
                <span>See everything I built</span>
                <ArrowRight
                  size={14}
                  className="transition-transform duration-150 ease-out group-hover:translate-x-0.5"
                />
              </Link>
            </div>
          </div>

          <div
            className="halo relative order-first mx-auto aspect-square w-[220px] rounded-[58px] shadow-[0_0_0_1px_rgba(20,32,27,.14),0_0_0_8px_#F7F8F5,0_0_0_9px_rgba(20,32,27,.08),0_34px_64px_-22px_rgba(20,32,27,.45)] after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:ring-1 after:ring-inset after:ring-ink/[0.07] md:order-none md:mt-3 md:w-full md:rounded-[84px]"
            style={{ '--halo': `url(${portraitGlow})` } as CSSProperties}
          >
            <Image
              src={portrait}
              alt="Portrait of Ahmed Mannai"
              fill
              priority
              sizes="(min-width: 768px) 340px, 220px"
              className="rounded-[inherit] object-cover"
            />
          </div>
        </section>

        {/* ─── Experience ───────────────────────────────────────── */}
        <section id="experience" className={`${SECTION} scroll-mt-20`}>
          <h2 className={H2}>Where I&rsquo;ve worked</h2>
          <div className="mt-9 max-w-[880px]">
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
                        r.now ? 'border-green bg-green' : 'border-line-strong bg-mist'
                      }`}
                    />
                  </div>
                  <div className={last ? '' : 'pb-10'}>
                    <p className="text-[15px] tabular-nums text-soft">{r.when}</p>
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
          </div>
        </section>

        {/* ─── Skills, by depth ─────────────────────────────────── */}
        <section className={SECTION}>
          <h2 className={H2}>What I can speak about</h2>
          <p className="mt-3 max-w-[52ch] text-[18px] text-soft">
            Sorted by how deep it goes, not by how good it looks in a list.
          </p>
          <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-8 border-t border-line pt-8 md:grid-cols-3">
            {skills.map((g) => (
              <div key={g.heading}>
                <h3 className="mb-2 text-[15px] font-semibold text-soft">{g.heading}</h3>
                <ul>
                  {g.items.map((s) => (
                    <li key={s} className="mt-1.5 text-[18px] text-ink">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* ─── Elsewhere ────────────────────────────────────────── */}
        <section className={SECTION}>
          <h2 className={H2}>Where else to find me</h2>
          <div className="mt-8 max-w-[880px] border-t border-line">
            {elsewhere.map(([label, href, what]) => (
              <Link
                key={label}
                href={href}
                className="focus-ring group -mx-3 flex items-baseline justify-between gap-6 rounded-xl border-b border-line px-3 py-5 transition-colors duration-150 ease-out hover:bg-ink/[0.03]"
              >
                <span className="inline-flex items-center gap-1.5 font-display text-[21px] font-semibold tracking-[-0.01em] text-ink transition-colors duration-150 ease-out group-hover:text-green">
                  <span>{label}</span>
                  <ArrowUpRight
                    size={15}
                    className="text-faint transition-transform duration-150 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-green"
                  />
                </span>
                <span className="text-right text-[15px] text-soft">{what}</span>
              </Link>
            ))}
          </div>
        </section>
      </div>
      <CloseBand section="about" />
    </>
  )
}
