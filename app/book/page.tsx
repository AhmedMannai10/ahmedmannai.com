import Link from '@/components/Link'
import CalEmbed from '@/components/CalEmbed'
import siteMetadata from '@/data/siteMetadata'
import { genPageMetadata } from 'app/seo'
import { CARD, PageHead, TEXT_LINK, WRAP } from '@/components/ui'

// Neutral on purpose (brief, #5): an intro call anyone can book. Nothing here
// says what the call is "for" beyond a conversation.

export const metadata = genPageMetadata({
  title: 'Book a call',
  description:
    'Book a 20-minute intro call with Ahmed Mannai, a product engineer and founder who builds the app and the infrastructure behind it.',
})

const good = [
  [
    'You are building a product',
    'and want a second pair of eyes on the app, the backend or the launch.',
  ],
  ['You need an engineer who owns it end to end', 'from the first screen to the cloud bill.'],
  ['You want to compare notes', 'on Flutter, Supabase, App Review, or building in public.'],
]

export default function Book() {
  const calLink = siteMetadata.calLink

  return (
    <div className={`${WRAP} pb-[72px] md:pb-[112px]`}>
      <PageHead
        title="Let's talk for 20 minutes."
        sub="A video call. Tell me what you're building and I'll tell you honestly whether I can help."
      />

      <div className="grid grid-cols-1 items-start gap-x-14 gap-y-10 md:grid-cols-[320px_minmax(0,1fr)]">
        <div>
          <h2 className="text-[15px] font-semibold text-soft">A good reason to book</h2>
          <ul className="mt-3 border-t border-line">
            {good.map(([title, rest]) => (
              <li key={title} className="border-b border-line py-4">
                <b className="font-display text-[19px] font-semibold tracking-[-0.01em] text-ink">
                  {title}
                </b>{' '}
                <span className="text-body">{rest}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-[15px] text-soft">
            Rather write?{' '}
            <Link href={`mailto:${siteMetadata.email}`} className={`${TEXT_LINK} min-h-0`}>
              Email me
            </Link>{' '}
            and I&rsquo;ll answer within a day.
          </p>
        </div>

        <div id="schedule" className={`${CARD} scroll-mt-24 overflow-hidden`}>
          {calLink ? (
            <CalEmbed calLink={calLink} />
          ) : (
            <div className="px-6 py-10 md:px-10 md:py-14">
              <h2 className="font-display text-[26px] font-semibold tracking-[-0.02em] text-ink">
                The calendar isn&rsquo;t connected yet.
              </h2>
              <p className="mt-3 max-w-[48ch] text-body">
                Email me with two or three times that suit you and I&rsquo;ll confirm one within a
                day.
              </p>
              <Link
                href={`mailto:${siteMetadata.email}?subject=Intro%20call`}
                className={`${TEXT_LINK} mt-3`}
              >
                {siteMetadata.email}
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
