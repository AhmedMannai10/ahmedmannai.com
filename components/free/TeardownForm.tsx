'use client'

import { useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import posthog from '../../lib/posthog-browser'
import Link from '@/components/Link'
import siteMetadata from '@/data/siteMetadata'
import { BTN_PRIMARY, CARD, TEXT_LINK } from '@/components/ui'
import { TEARDOWN_MAILTO } from '@/data/freeData'

type Track = 'cloud' | 'mobile' | 'both'
type Status = 'idle' | 'sending' | 'done' | 'error'

const TRACK_OPTIONS: { id: Track; label: string }[] = [
  { id: 'cloud', label: 'Cloud / Infra' },
  { id: 'mobile', label: 'Flutter / App Store' },
  { id: 'both', label: 'Both' },
]

export const SCORECARD_STORAGE_KEY = 'am_cloud_scorecard_summary'

export default function TeardownForm() {
  const searchParams = useSearchParams()
  const [email, setEmail] = useState('')
  const [track, setTrack] = useState<Track>('cloud')
  const [url, setUrl] = useState('')
  const [details, setDetails] = useState('')
  const [company, setCompany] = useState('')
  const [status, setStatus] = useState<Status>('idle')
  const [errorMessage, setErrorMessage] = useState('')
  const [prefilledFromScorecard, setPrefilledFromScorecard] = useState(false)

  useEffect(() => {
    const paramTrack = searchParams.get('track')
    if (paramTrack === 'cloud' || paramTrack === 'mobile' || paramTrack === 'both') {
      setTrack(paramTrack)
    }
    if (searchParams.get('from') === 'scorecard') {
      try {
        const saved = sessionStorage.getItem(SCORECARD_STORAGE_KEY)
        if (saved) {
          setDetails(saved)
          setPrefilledFromScorecard(true)
        }
      } catch {
        // Ignore storage restrictions
      }
    }
  }, [searchParams])

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (status === 'sending') return

    setStatus('sending')
    setErrorMessage('')
    posthog.capture('free_teardown_form_submitted', {
      track,
      from_scorecard: prefilledFromScorecard,
    })

    try {
      const res = await fetch('/api/teardown', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, track, url, details, company }),
      })
      const data = await res.json()
      if (!res.ok || data.error) {
        setStatus('error')
        setErrorMessage(data.error || 'Could not send your request. Use the email link below.')
        return
      }
      setStatus('done')
      try {
        sessionStorage.removeItem(SCORECARD_STORAGE_KEY)
      } catch {
        // Ignore
      }
    } catch {
      setStatus('error')
      setErrorMessage('Network error on my end. Use the email link below instead.')
    }
  }

  if (status === 'done') {
    return (
      <div className={`${CARD} p-6 md:p-9`}>
        <p className="text-[14px] font-semibold text-green">Request received</p>
        <h2 className="mt-2 font-display text-[28px] font-semibold leading-[1.15] tracking-[-0.02em] text-ink">
          Got it. I will reply within 24 hours.
        </h2>
        <p className="mt-3 max-w-[52ch] text-body">
          I will check your note, ask one or two quick follow-ups if needed, and send back your
          10-minute Loom with the top three fixes.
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
    <form onSubmit={submit} className={`${CARD} space-y-6 p-6 md:p-9`}>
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
        <span className="block text-[15px] font-semibold text-ink">What should I look at?</span>
        <div className="mt-2.5 flex flex-wrap gap-2" role="radiogroup" aria-label="Teardown track">
          {TRACK_OPTIONS.map((opt) => {
            const active = track === opt.id
            return (
              <button
                key={opt.id}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setTrack(opt.id)}
                className={`focus-ring min-h-[44px] rounded-full border px-4 text-[15px] font-medium active:scale-[0.97] motion-safe:transition-transform ${
                  active
                    ? 'border-forest bg-forest text-cream'
                    : 'border-line-strong bg-mist text-ink hover:border-ink'
                }`}
              >
                {opt.label}
              </button>
            )
          })}
        </div>
      </div>

      <div>
        <label htmlFor="teardown-email" className="block text-[15px] font-semibold text-ink">
          Your email
        </label>
        <input
          id="teardown-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@company.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mt-2 h-12 w-full rounded-full border border-line-strong bg-mist px-5 text-[16px] text-ink placeholder-faint focus:border-green focus:outline-none focus:ring-0"
        />
      </div>

      <div>
        <label htmlFor="teardown-url" className="block text-[15px] font-semibold text-ink">
          Link to repo, app or site <span className="font-normal text-soft">(optional)</span>
        </label>
        <input
          id="teardown-url"
          name="url"
          type="text"
          placeholder="https://..."
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          className="mt-2 h-12 w-full rounded-full border border-line-strong bg-mist px-5 text-[16px] text-ink placeholder-faint focus:border-green focus:outline-none focus:ring-0"
        />
      </div>

      <div>
        <label htmlFor="teardown-details" className="block text-[15px] font-semibold text-ink">
          What is slowing you down or what do you want checked?
        </label>
        {prefilledFromScorecard && (
          <p className="mt-1 text-[14px] text-green">
            Pre-filled from your Cloud Scorecard. Edit anything you like before sending.
          </p>
        )}
        <textarea
          id="teardown-details"
          name="details"
          required
          rows={5}
          placeholder="Example: AWS bill is $450/mo on ECS + RDS for 200 daily users and deploys still use static IAM keys. Or: submitting our first Flutter subscription app next week and want a sanity check."
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          className="mt-2 w-full rounded-card border border-line-strong bg-mist px-4 py-3 text-[16px] leading-[1.5] text-ink placeholder-faint focus:border-green focus:outline-none focus:ring-0"
        />
      </div>

      {status === 'error' && (
        <p role="alert" className="text-[15px] text-[#9B2C2C]">
          {errorMessage}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status === 'sending'}
          className={`${BTN_PRIMARY} disabled:cursor-default disabled:opacity-70`}
        >
          {status === 'sending' ? 'Sending...' : 'Request free 10-min Loom'}
        </button>
        <p className="text-[15px] text-soft">
          Prefer email?{' '}
          <a
            href={TEARDOWN_MAILTO}
            className="text-green underline underline-offset-2 hover:text-green-hover"
          >
            {siteMetadata.email}
          </a>
        </p>
      </div>
    </form>
  )
}
