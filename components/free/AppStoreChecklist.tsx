'use client'

import { useEffect, useRef, useState } from 'react'
import posthog from '../../lib/posthog-browser'
import { BTN_QUIET, CARD } from '@/components/ui'

type ChecklistEntry = {
  id: string
  guideline: string
  title: string
  trigger: string
  check: string
  replyTemplate: string
}

const ITEMS: ChecklistEntry[] = [
  {
    id: '5-1-1-v',
    guideline: 'Guideline 5.1.1(v)',
    title: 'In-app account deletion actually deletes everything',
    trigger:
      'Your app lets someone create an account, and deletion either requires emailing support, opening a website, or only deletes the profile row while leaving the auth user behind.',
    check:
      'Add Settings -> Danger zone -> confirm deletion. Call a JWT-verified server endpoint that deletes storage files first, cascades table rows, then deletes the auth record. State in the dialog that deleting the account does not cancel an active Apple subscription.',
    replyTemplate:
      'Account deletion is available in-app at Settings -> Danger zone. It requires explicit confirmation and removes the authentication record, user profile, device tokens, and uploaded files. Build X.Y.Z (N).',
  },
  {
    id: '3-1-2-paywall',
    guideline: 'Guideline 3.1.2(c)',
    title: 'Billed amount is the largest price, and legal links sit on the paywall',
    trigger:
      'Showing a derived "$2.49/week" figure larger than the actual annual charge, hiding Terms and Privacy in Settings only, or animating the close button in after a delay.',
    check:
      'Render the store billed amount as the largest price on screen. Put clickable Terms, Privacy and Restore controls right on the paywall (in a Wrap so narrow devices never clip them) and keep the close control visible from frame one.',
    replyTemplate:
      'The paywall has been updated so the billed amount is the most prominent price on screen, with per-period figures in subordinate type. Terms of Use, Privacy Policy and Restore Purchases links sit directly on the paywall. Build X.Y.Z (N) contains this change.',
  },
  {
    id: '3-1-2-eula',
    guideline: 'Guideline 3.1.2(c)',
    title: 'Functional EULA link is inside App Store Connect metadata',
    trigger:
      'Auto-renewing subscriptions rejected even when in-app legal screens exist, because the App Description itself had no clickable Terms of Use link.',
    check:
      'Paste your Terms URL (or Apple’s standard EULA: https://www.apple.com/legal/internet-services/itunes/dev/stdeula/) directly into the App Description in App Store Connect before submitting.',
    replyTemplate:
      'A functional Terms of Use (EULA) link has been added to the App Description. The app also links to Terms and Privacy from the paywall and Settings. This is a metadata change only; build X.Y.Z (N) is unchanged.',
  },
  {
    id: '3-1-1-restore',
    guideline: 'Guideline 3.1.1',
    title: 'Restore Purchases works and syncs server-side entitlements',
    trigger:
      'A user reinstalls or switches phones and has no visible Restore button, or entitlements were cached only in local storage.',
    check:
      'Keep a visible Restore Purchases button on the paywall that calls the store restore API and syncs your server-side entitlement table.',
    replyTemplate:
      'A Restore Purchases button is available directly on the paywall. Tapping it restores active App Store transactions and syncs entitlement state from the server. Build X.Y.Z (N).',
  },
  {
    id: '2-1-b-iap',
    guideline: 'Guideline 2.1(b)',
    title: 'Every IAP product is inside the Draft Submission (count the rows)',
    trigger:
      'Apple says in-app purchases are unavailable for review even though they exist with screenshots attached.',
    check:
      'Click Add for Review on the app version AND on each IAP product individually. Open the Draft Submission and count the rows before clicking Submit (1 version + 2 plans = 3 rows). Remember your first subscription group must ride a new binary.',
    replyTemplate:
      'The in-app purchases have now been added to this submission. Each product was added individually alongside the version, and the draft submission lists all N items. Build X.Y.Z (N) is unchanged.',
  },
  {
    id: '2-3-2-desc',
    guideline: 'Guideline 2.3.2',
    title: 'App Description separates paid features from free ones',
    trigger:
      'Marketing copy lists paid subscription features without stating they require payment, because the pricing table only exists on your website.',
    check:
      'Put paid features under a clear "PRO — PAID SUBSCRIPTION" heading in the App Description and add a short "SUBSCRIPTION TERMS" paragraph stating renewal and cancellation.',
    replyTemplate:
      'The App Description has been updated. Paid capabilities now appear under a "PRO — PAID SUBSCRIPTION" heading, and a "SUBSCRIPTION TERMS" paragraph states the auto-renewing term, price, and cancellation policy. This is a metadata change only; build X.Y.Z (N) is unchanged.',
  },
  {
    id: '4-ipad',
    guideline: 'Guideline 4',
    title: 'Every screen fits the 375x667 iPad compatibility window',
    trigger:
      'An iPhone-only app runs on Apple’s review iPad in a fixed 375x667 portrait window. A 2.4pt Row overflow has no yellow bar in release builds — two labels just paint over each other.',
    check:
      'Run a Flutter widget fit test at 375x667 (padding top 20, bottom 25) and 1.3x text scale with your real bundled fonts loaded (not Ahem). Fail CI on any RenderFlex overflow.',
    replyTemplate:
      'Thank you for the screenshot. The overlap was a layout overflow in the fixed 375x667 compatibility window iPhone-only apps receive on iPad. The layout has been corrected and an automated test now checks every screen at that geometry. Build X.Y.Z (N) contains the fix.',
  },
  {
    id: '2-1-info',
    guideline: 'Guideline 2.1',
    title: 'Cold-launch recording + App Review Notes ready under 4,000 chars',
    trigger:
      'Thin App Review Notes trigger an "Information Needed" rejection asking for a full-flow screen recording and seven standard questions.',
    check:
      'Keep a 60-second screen recording starting from cold launch (sign-in, core flow, sandbox purchase, restore, permissions, account deletion) and a condensed notes block under 4,000 characters with working reviewer credentials.',
    replyTemplate:
      'Thank you for the review. A screen recording starting from a cold launch is attached; it covers sign-in, core usage, sandbox purchase, restore, every permission prompt, and account deletion. Reviewer credentials are in App Review Information. Build X.Y.Z (N) is unchanged; no code change was required.',
  },
  {
    id: 'binary-preflight',
    guideline: 'Release preflight',
    title: 'Binary has no placeholder text, missing Firebase plist, or unpushed migrations',
    trigger:
      'A gitignored GoogleService-Info.plist left out of the Xcode target, placeholder legal copy shipping to review, or a build number App Store Connect already consumed.',
    check:
      'Run preflight.sh against your source tree and compiled Dart snapshot (App.framework/App or libapp.so) before uploading to App Store Connect.',
    replyTemplate:
      'All release artifacts were verified with our preflight script (placeholder strings removed, production backend migrations applied, and build number incremented).',
  },
]

export default function AppStoreChecklist() {
  const [checked, setChecked] = useState<Record<string, boolean>>({})
  const [openReply, setOpenReply] = useState<string | null>(null)
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const doneCount = Object.values(checked).filter(Boolean).length

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current)
    }
  }, [])

  const toggle = (id: string) => {
    setChecked((prev) => {
      const next = { ...prev, [id]: !prev[id] }
      const count = Object.values(next).filter(Boolean).length
      if (count === ITEMS.length) {
        posthog.capture('app_store_checklist_completed', { items: ITEMS.length })
      }
      return next
    })
  }

  const copyReply = async (item: ChecklistEntry) => {
    try {
      await navigator.clipboard.writeText(item.replyTemplate)
      setCopiedId(item.id)
      posthog.capture('app_store_reply_copied', { guideline: item.guideline })
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current)
      copyTimerRef.current = setTimeout(() => setCopiedId(null), 1800)
    } catch {
      // Ignore clipboard failures
    }
  }

  return (
    <div className="space-y-8">
      <div className={`${CARD} flex flex-wrap items-center justify-between gap-4 p-6`}>
        <div>
          <p className="text-[15px] font-semibold text-soft">Submission readiness</p>
          <p className="mt-1 font-display text-[32px] font-semibold tabular-nums leading-none tracking-[-0.025em] text-ink">
            {doneCount} of {ITEMS.length}{' '}
            <span className="text-[20px] font-normal text-soft">verified</span>
          </p>
          <div
            aria-hidden="true"
            className="mt-3 h-1.5 w-[200px] overflow-hidden rounded-full bg-line"
          >
            <div
              className="h-full w-full origin-left rounded-full bg-forest transition-transform duration-200 ease-out"
              style={{ transform: `scaleX(${doneCount / ITEMS.length})` }}
            />
          </div>
        </div>
        <div className="flex flex-wrap gap-2.5">
          {doneCount > 0 && (
            <button
              type="button"
              onClick={() => setChecked({})}
              className="focus-ring inline-flex min-h-[44px] items-center rounded-full px-3 text-[15px] font-medium text-soft hover:text-ink"
            >
              Clear checks
            </button>
          )}
          <a
            href="/static/flutter-app-store-rejections-preflight.pdf"
            download
            onClick={() => posthog.capture('app_store_pdf_clicked', { section: 'checklist_bar' })}
            className={BTN_QUIET}
          >
            Download 1-page PDF
          </a>
        </div>
      </div>

      <ul className="border-t border-line">
        {ITEMS.map((item) => {
          const isDone = Boolean(checked[item.id])
          const isReplyOpen = openReply === item.id
          return (
            <li key={item.id} className="border-b border-line py-6">
              <div className="flex items-start gap-4">
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={isDone}
                  aria-label={`Mark ${item.title} as verified`}
                  onClick={() => toggle(item.id)}
                  className={`focus-ring mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-[transform,background-color,border-color,color] duration-150 ease-out [-webkit-tap-highlight-color:transparent] motion-safe:active:scale-[0.94] ${
                    isDone
                      ? 'border-forest bg-forest text-cream'
                      : 'border-line-strong bg-mist-hi text-transparent hover:border-ink'
                  }`}
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M4.5 10.5 8.2 14.2 15.8 6.4" />
                  </svg>
                </button>

                <div className="min-w-0 flex-1">
                  <p className="text-[15px] font-medium text-green">{item.guideline}</p>
                  <h3
                    className={`mt-0.5 font-display text-[21px] font-semibold leading-[1.25] tracking-[-0.015em] ${
                      isDone ? 'text-soft line-through' : 'text-ink'
                    }`}
                  >
                    {item.title}
                  </h3>

                  <p className="mt-2 max-w-[60ch] text-[16px] text-soft">
                    <strong className="font-semibold text-ink">What sets it off:</strong>{' '}
                    {item.trigger}
                  </p>
                  <p className="mt-2 max-w-[60ch] text-[16px] text-body">
                    <strong className="font-semibold text-ink">Before you submit:</strong>{' '}
                    {item.check}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setOpenReply(isReplyOpen ? null : item.id)}
                      className="focus-ring inline-flex min-h-[44px] items-center text-[15px] font-medium text-green underline decoration-green/30 underline-offset-[5px] hover:text-green-hover"
                    >
                      {isReplyOpen ? 'Hide reply template' : 'Show Resolution Center reply'}
                    </button>
                  </div>

                  {isReplyOpen && (
                    <div className="mt-3 rounded-thumb border border-line bg-mist-hi p-4">
                      <p className="text-[15px] leading-[1.6] text-ink">{item.replyTemplate}</p>
                      <button
                        type="button"
                        onClick={() => copyReply(item)}
                        className="focus-ring mt-3 inline-flex min-h-[44px] items-center rounded-full border border-line-strong bg-mist px-4 text-[15px] font-semibold text-green transition-[transform,border-color,color] duration-150 ease-out [-webkit-tap-highlight-color:transparent] hover:border-ink hover:text-green-hover motion-safe:active:scale-[0.97]"
                      >
                        {copiedId === item.id ? 'Copied reply' : 'Copy reply template'}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
