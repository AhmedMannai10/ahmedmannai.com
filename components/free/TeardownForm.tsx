'use client'

import { useState } from 'react'
import posthog from '../../lib/posthog-browser'
import Link from '@/components/Link'
import { BTN_PRIMARY, CARD, TEXT_LINK } from '@/components/ui'

type Status = 'idle' | 'sending' | 'done' | 'error'

export default function TeardownForm() {
  const [email, setEmail] = useState('')
  const [details, setDetails] = useState('')
  const [company, setCompany] = useState('')
  const [status, setStatus] = useState<Status>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim() || status === 'sending') return

    setStatus('sending')
    setErrorMessage('')
    posthog.capture('free_teardown_form_submitted', {
      source: 'teardown_page',
      has_note: Boolean(details.trim()),
    })

    try {
      const res = await fetch('/api/teardown', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, details, source: 'teardown_page', company }),
      })
      const data = await res.json()
      if (!res.ok || data.error) {
        setStatus('error')
        setErrorMessage(data.error || 'That address looks wrong. Try again.')
        return
      }
      setEmail('')
      setDetails('')
      setStatus('done')
    } catch {
      setStatus('error')
      setErrorMessage('Something broke on my end. Try again in a minute.')
    }
  }

  if (status === 'done') {
    return (
      <div className={`${CARD} p-6 md:p-9`}>
        <p className="text-[15px] font-semibold text-green">Spot requested</p>
        <h2 className="mt-2 font-display text-[28px] font-semibold leading-[1.15] tracking-[-0.02em] text-ink">
          Got it. I will email you within 24 hours.
        </h2>
        <p className="mt-3 max-w-[52ch] text-body">
          No need to send anything now. I will reach out to ask what you want checked and record
          your 10-minute Loom.
        </p>
        <div className="mt-6 flex flex-wrap gap-5">
          <Link href="/free" className={TEXT_LINK}>
            Back to free tools
          </Link>
          <Link href="/book" className={TEXT_LINK}>
            Or book a 20-minute call
          </Link>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={submit} className={`${CARD} space-y-5 p-6 md:p-9`}>
      {/* Honeypot */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="teardown-company">Company</label>
        <input
          id="teardown-company"
          name="company"
          tabIndex={-1}
          autoComplete="off"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
        />
      </div>

      <div>
        <h2 className="font-display text-[24px] font-semibold leading-[1.2] tracking-[-0.015em] text-ink">
          Just enter your email.
        </h2>
        <p className="mt-1.5 text-body">
          That is it. I will email you within 24 hours to ask what you want me to look at.
        </p>
      </div>

      <div className="flex flex-col gap-2.5 sm:flex-row">
        <label htmlFor="teardown-email" className="min-w-0 flex-1">
          <span className="sr-only">Email address</span>
          <input
            id="teardown-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="h-12 w-full rounded-full border border-line-strong bg-mist px-5 text-[16px] text-ink placeholder-faint transition-colors duration-150 ease-out focus:border-green focus:outline-none focus:ring-0"
          />
        </label>
        <button
          type="submit"
          disabled={status === 'sending'}
          className={`${BTN_PRIMARY} shrink-0 disabled:cursor-default disabled:opacity-70`}
        >
          {status === 'sending' ? 'Sending...' : 'Claim a free spot'}
        </button>
      </div>

      <label htmlFor="teardown-note" className="block">
        <span className="sr-only">Optional link or short note</span>
        <input
          id="teardown-note"
          name="details"
          type="text"
          placeholder="Optional: link or 1-line note (AWS bill, repo, Flutter app...)"
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          className="h-11 w-full rounded-full border border-line-strong bg-mist px-5 text-[15px] text-ink placeholder-faint transition-colors duration-150 ease-out focus:border-green focus:outline-none focus:ring-0"
        />
      </label>

      {status === 'error' && (
        <p role="alert" className="text-[15px] text-[#9B2C2C]">
          {errorMessage}
        </p>
      )}
    </form>
  )
}
