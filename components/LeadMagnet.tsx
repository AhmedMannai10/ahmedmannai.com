'use client'

import { useId, useRef, useState } from 'react'
import posthog from '../lib/posthog-browser'

type Status = 'idle' | 'sending' | 'done' | 'error'

/**
 * Email-gated download, in the instrument-panel idiom — hairline box, engraved
 * mono label, one signal-coloured control. Reuses the existing /api/newsletter
 * route (Loops), then swaps the form for the download link in place.
 *
 * The gate is soft on purpose: the file sits at a public path, so a reader who
 * would rather not hand over an address is never actually blocked. It filters
 * for intent, it does not enforce payment.
 */
export default function LeadMagnet({
  label = 'Get the PDF',
  title,
  blurb,
  bullets = [],
  fileUrl,
  fileMeta = 'PDF',
  buttonLabel = 'Send it',
  downloadLabel = 'Download the checklist',
  helpNote,
  section = 'lead-magnet',
}: {
  label?: string
  title: string
  blurb?: string
  bullets?: string[]
  fileUrl: string
  fileMeta?: string
  buttonLabel?: string
  downloadLabel?: string
  helpNote?: string
  section?: string
}) {
  const inputEl = useRef<HTMLInputElement>(null)
  // Two of these render on the same post — the id has to be unique per instance
  // or the second label points at the first input.
  const fieldId = useId()
  const [status, setStatus] = useState<Status>('idle')
  const [message, setMessage] = useState('')

  const subscribe = async (e: React.FormEvent) => {
    e.preventDefault()
    const email = inputEl.current?.value
    if (!email || status === 'sending') return

    setStatus('sending')
    posthog.capture('lead_magnet_requested', { section, asset: fileUrl })

    try {
      const res = await fetch('/api/newsletter', {
        body: JSON.stringify({ email, source: section, asset: fileUrl }),
        headers: { 'Content-Type': 'application/json' },
        method: 'POST',
      })
      const { error } = await res.json()

      if (error) {
        setStatus('error')
        setMessage('That address looks wrong. Try again, or just take the file below.')
        posthog.capture('lead_magnet_failed', { section, asset: fileUrl })
        return
      }

      if (inputEl.current) inputEl.current.value = ''
      setStatus('done')
      posthog.capture('lead_magnet_delivered', { section, asset: fileUrl })
    } catch {
      setStatus('error')
      setMessage('Something broke on my end. The file is linked below either way.')
      posthog.capture('lead_magnet_failed', { section, asset: fileUrl })
    }
  }

  const delivered = status === 'done'

  return (
    <div className="not-prose my-10 rounded-card border border-ink/[0.08] bg-mist-hi p-6 shadow-[inset_0_1px_0_rgba(255,255,255,.75),0_1px_2px_rgba(18,32,26,.04),0_14px_30px_-22px_rgba(18,32,26,.18)] md:p-7">
      <p className="flex flex-wrap items-baseline justify-between gap-x-4 text-[15px] text-soft">
        <span>{label}</span>
        <span>{fileMeta}</span>
      </p>
      <p className="mt-2 font-display text-[22px] font-semibold leading-[1.2] tracking-[-0.015em] text-ink">
        {title}
      </p>

      {blurb && <p className="mt-2 text-body">{blurb}</p>}

      {bullets.length > 0 && (
        <ul className="mt-4 flex flex-col gap-2">
          {bullets.map((b) => (
            <li key={b} className="flex gap-3 text-body">
              <span
                aria-hidden="true"
                className="mt-[0.62em] h-[6px] w-[6px] shrink-0 rounded-full bg-green"
              />
              <span>{b}</span>
            </li>
          ))}
        </ul>
      )}

      {!delivered ? (
        <form onSubmit={subscribe} className="mt-5 flex flex-col gap-2 sm:flex-row">
          <label htmlFor={fieldId} className="flex-1">
            <span className="sr-only">Email address</span>
            <input
              ref={inputEl}
              id={fieldId}
              name="email"
              type="email"
              autoComplete="email"
              required
              placeholder="you@example.com"
              className="h-12 w-full rounded-full border border-line-strong bg-mist px-5 text-base text-ink placeholder-faint transition-colors duration-150 ease-out focus:border-green focus:outline-none focus:ring-0"
            />
          </label>
          <button
            type="submit"
            disabled={status === 'sending'}
            className="focus-ring h-12 shrink-0 rounded-full bg-forest px-6 text-[16px] font-medium text-cream shadow-[inset_0_1px_0_rgba(255,255,255,.1),0_1px_2px_rgba(20,32,27,.4)] transition-[transform,background-color,color] duration-150 ease-out [-webkit-tap-highlight-color:transparent] hover:bg-forest-hi disabled:cursor-default disabled:opacity-75 motion-safe:active:scale-[0.97]"
          >
            {status === 'sending' ? 'Sending' : buttonLabel}
          </button>
        </form>
      ) : (
        <a
          href={fileUrl}
          download
          onClick={() => posthog.capture('lead_magnet_downloaded', { section, asset: fileUrl })}
          className="focus-ring mt-5 inline-flex h-12 items-center justify-center rounded-full bg-forest px-6 text-[16px] font-medium text-cream shadow-[inset_0_1px_0_rgba(255,255,255,.1),0_1px_2px_rgba(20,32,27,.4)] transition-[transform,background-color,color] duration-150 ease-out [-webkit-tap-highlight-color:transparent] hover:bg-forest-hi hover:text-cream motion-safe:active:scale-[0.97]"
        >
          {downloadLabel}
        </a>
      )}

      {status === 'error' && (
        <p role="alert" className="mt-2 text-[15px] text-[#9B2C2C]">
          {message}
        </p>
      )}

      <p className="mt-3 text-[15px] text-soft">
        {delivered ? (
          <>
            You&rsquo;re on the list. The file is above, and nothing else is gated.
            {helpNote ? ` ${helpNote}` : ''}
          </>
        ) : (
          <>
            One email each Sunday, unsubscribe in one click. Or skip the box:{' '}
            <a
              href={fileUrl}
              download
              onClick={() =>
                posthog.capture('lead_magnet_direct_download', { section, asset: fileUrl })
              }
              className="text-green underline underline-offset-2 hover:text-green-hover"
            >
              the file is right here
            </a>
            .{helpNote ? ` ${helpNote}` : ''}
          </>
        )}
      </p>
    </div>
  )
}
