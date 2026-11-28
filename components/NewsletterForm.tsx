'use client'

import { useRef, useState } from 'react'
import posthog from '../lib/posthog-browser'

type Status = 'idle' | 'sending' | 'done' | 'error'

const TONES = {
  light: {
    label: 'text-soft',
    input:
      'border-line-strong bg-mist-hi text-ink placeholder-faint focus:border-green disabled:text-soft',
    button: 'border-line-strong bg-mist-hi text-ink hover:border-ink',
    error: 'text-[#9B2C2C]',
  },
  dark: {
    label: 'text-cream-soft',
    input:
      'border-cream/[0.22] bg-cream/[0.06] text-cream placeholder-cream-faint focus:border-cream/60 disabled:text-cream-soft',
    button: 'border-cream/[0.18] bg-cream/[0.08] text-cream hover:border-cream/50',
    error: 'text-note',
  },
}

/**
 * Email field and button, side by side, both pills. Posts to /api/newsletter
 * (Loops). `tone="dark"` is for the forest closing band.
 */
export default function NewsletterForm({
  label,
  buttonLabel = 'Subscribe',
  section = 'newsletter',
  tone = 'light',
  layout = 'row',
}: {
  label?: string
  buttonLabel?: string
  section?: string
  tone?: keyof typeof TONES
  layout?: 'row' | 'stack'
}) {
  const inputEl = useRef<HTMLInputElement>(null)
  const [status, setStatus] = useState<Status>('idle')
  const [message, setMessage] = useState('')
  const t = TONES[tone]

  const subscribe = async (e: React.FormEvent) => {
    e.preventDefault()
    const email = inputEl.current?.value
    if (!email || status === 'sending') return

    // The button answers the press straight away; the request can take a while.
    setStatus('sending')
    posthog.capture('newsletter_subscription_requested', { section })

    try {
      const res = await fetch('/api/newsletter', {
        body: JSON.stringify({ email, source: section }),
        headers: { 'Content-Type': 'application/json' },
        method: 'POST',
      })
      const { error } = await res.json()

      if (error) {
        setStatus('error')
        setMessage('That address is invalid, or already subscribed.')
        return
      }

      if (inputEl.current) inputEl.current.value = ''
      setStatus('done')
    } catch {
      setStatus('error')
      setMessage('Something broke on my end. Try again in a minute.')
    }
  }

  const subscribed = status === 'done'
  const inputId = `newsletter-email-${section}`

  return (
    <div>
      {label && <p className={`mb-3 text-[15px] font-semibold ${t.label}`}>{label}</p>}
      <form
        onSubmit={subscribe}
        className={`flex max-w-[440px] flex-col gap-2.5 ${layout === 'row' ? 'sm:flex-row' : ''}`}
      >
        <label htmlFor={inputId} className="min-w-0 flex-1">
          <span className="sr-only">Email address</span>
          <input
            ref={inputEl}
            id={inputId}
            name="email"
            type="email"
            autoComplete="email"
            required
            disabled={subscribed}
            placeholder={subscribed ? "You're on the list." : 'you@example.com'}
            className={`h-12 w-full rounded-full border px-5 text-[17px] transition-colors duration-150 ease-out focus:outline-none focus:ring-0 ${t.input}`}
          />
        </label>
        <button
          type="submit"
          disabled={subscribed || status === 'sending'}
          className={`${tone === 'dark' ? 'focus-ring-dark' : 'focus-ring'} h-12 shrink-0 rounded-full border px-6 text-[17px] font-medium transition-[transform,background-color,border-color,color] duration-150 ease-out [-webkit-tap-highlight-color:transparent] disabled:cursor-default disabled:opacity-75 motion-safe:active:scale-[0.97] ${t.button}`}
        >
          {subscribed ? 'Done' : status === 'sending' ? 'Sending' : buttonLabel}
        </button>
      </form>
      {status === 'error' && (
        <p role="alert" className={`mt-2 text-[15px] ${t.error}`}>
          {message}
        </p>
      )}
    </div>
  )
}
