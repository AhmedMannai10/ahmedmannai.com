'use client'

import Link from '@/components/Link'
import { BTN_CREAM } from '@/components/ui'
import posthog from '../../lib/posthog-browser'

export default function TeardownBanner({
  section,
  track,
  heading = 'Want me to look at yours for free?',
  body = 'I do five free 10-minute Loom teardowns a month. Send me a sanitized AWS or GCP summary, a Terraform plan, or a Flutter app before App Store review. I will send back a short video with the top three fixes.',
  note = ['5 spots a month.', 'no pitch.'],
}: {
  section: string
  track?: 'cloud' | 'mobile' | 'both'
  heading?: string
  body?: string
  note?: string[]
}) {
  const href = track ? `/free/teardown?track=${track}` : '/free/teardown'

  return (
    <section className="stage relative mt-14 overflow-hidden rounded-tile border border-cream/[0.06] bg-forest px-6 py-9 shadow-[0_30px_60px_-32px_rgba(20,32,27,.55)] md:mt-20 md:px-10 md:py-12">
      {note && (
        <span
          aria-hidden="true"
          className="pointer-events-none mb-3 block -rotate-2 font-hand text-[25px] leading-[1.05] text-note md:absolute md:right-10 md:top-9 md:mb-0 md:rotate-3 md:text-right"
        >
          {note.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </span>
      )}

      <h2 className="max-w-[20ch] font-display text-[28px] font-semibold leading-[1.1] tracking-[-0.025em] text-cream md:text-[36px]">
        {heading}
      </h2>
      <p className="mt-3 max-w-[54ch] text-cream-soft">{body}</p>
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <Link
          href={href}
          onClick={() => posthog.capture('free_teardown_cta_clicked', { section, track })}
          className={BTN_CREAM}
        >
          Request a free teardown
        </Link>
        <Link
          href="/book"
          onClick={() => posthog.capture('free_teardown_book_clicked', { section })}
          className="focus-ring inline-flex min-h-[44px] items-center font-medium text-cream underline decoration-cream/40 underline-offset-[5px] hover:text-cream hover:decoration-cream"
        >
          Or book a 20-minute call
        </Link>
      </div>
    </section>
  )
}
