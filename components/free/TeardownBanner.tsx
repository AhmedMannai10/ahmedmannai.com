'use client'

import { useId, useRef, useState } from 'react'
import Link from '@/components/Link'
import { BTN_CREAM } from '@/components/ui'
import posthog from '../../lib/posthog-browser'

type Status = 'idle' | 'sending' | 'done' | 'error'

export default function TeardownBanner({
  section,
  track = 'cloud',
  heading = 'Want me to look at yours for free?',
  body = 'I do five free 10-minute Loom teardowns a month. Drop your email and I will reach out within 24 hours to ask what you want checked.',
  note = ['5 spots a month.', 'no pitch.'],
}: {
  section: string
  track?: 'cloud' | 'mobile' | 'both'
  heading?: string
  body?: string
  note?: string[]
}) {
  const inputId = useId()
  const noteId = useId()
  const inputRef = useRef<HTMLInputElement>(null)
  const noteRef = useRef<HTMLInputElement>(null)
  const [status, setStatus] = useState<Status>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    const email = inputRef.current?.value.trim()
    const details = noteRef.current?.value.trim() || ''
    if (!email || status === 'sending') return

    setStatus('sending')
    setErrorMessage('')
    posthog.capture('free_teardown_inline_requested', {
      section,
      track,
      has_note: Boolean(details),
    })

    try {
      const res = await fetch('/api/teardown', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, track, source: section, details }),
      })
      const data = await res.json()
      if (!res.ok || data.error) {
        setStatus('error')
        setErrorMessage(data.error || 'That address looks wrong. Try again.')
        return
      }
      if (inputRef.current) inputRef.current.value = ''
      if (noteRef.current) noteRef.current.value = ''
      setStatus('done')
    } catch {
      setStatus('error')
      setErrorMessage('Something broke on my end. Try again in a minute.')
    }
  }

  return (
    <section className="stage relative mt-14 overflow-hidden rounded-tile border border-cream/[0.08] bg-forest px-6 py-9 shadow-[inset_0_1px_0_rgba(255,255,255,.08),0_30px_60px_-32px_rgba(20,32,27,.55)] md:mt-20 md:px-10 md:py-12">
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

      {status === 'done' ? (
        <p className="mt-6 text-[17px] font-medium text-cream">
          Got it. I will email you within 24 hours to get your link or setup.
        </p>
      ) : (
        <form onSubmit={submit} className="mt-6 max-w-[520px] space-y-2.5">
          <div className="flex flex-col gap-2.5 sm:flex-row">
            <label htmlFor={inputId} className="min-w-0 flex-1">
              <span className="sr-only">Email address</span>
              <input
                ref={inputRef}
                id={inputId}
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="you@company.com"
                className="h-12 w-full rounded-full border border-cream/[0.22] bg-cream/[0.06] px-5 text-[17px] text-cream placeholder-cream-faint transition-colors duration-150 ease-out focus:border-cream/60 focus:outline-none focus:ring-0"
              />
            </label>
            <button
              type="submit"
              disabled={status === 'sending'}
              className={`${BTN_CREAM} shrink-0 disabled:cursor-default disabled:opacity-75`}
            >
              {status === 'sending' ? 'Sending...' : 'Claim a free spot'}
            </button>
          </div>
          <label htmlFor={noteId} className="block">
            <span className="sr-only">Optional link or short note</span>
            <input
              ref={noteRef}
              id={noteId}
              name="details"
              type="text"
              placeholder="Optional: link or short note"
              className="h-11 w-full rounded-full border border-cream/[0.14] bg-cream/[0.04] px-5 text-[15px] text-cream placeholder-cream-faint transition-colors duration-150 ease-out focus:border-cream/50 focus:outline-none focus:ring-0"
            />
          </label>
        </form>
      )}

      {status === 'error' && (
        <p role="alert" className="mt-2.5 text-[15px] text-note">
          {errorMessage}
        </p>
      )}

      <p className="mt-4 text-[15px] text-cream-soft">
        Just your email. Nothing to write upfront.{' '}
        <Link
          href="/book"
          onClick={() => posthog.capture('free_teardown_book_clicked', { section })}
          className="focus-ring-dark inline-flex min-h-[44px] items-center text-cream underline decoration-cream/40 underline-offset-[4px] transition-[color,text-decoration-color] duration-150 ease-out hover:text-cream hover:decoration-cream"
        >
          Or book a 20-minute call
        </Link>
        .
      </p>
    </section>
  )
}
