'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import posthog from '../../lib/posthog-browser'
import Link from '@/components/Link'
import { BTN_PRIMARY, BTN_QUIET, CARD } from '@/components/ui'

type Answer = 'pass' | 'fix' | 'unsure'
type Group = 'cost' | 'security' | 'reliability'

type CheckItem = {
  id: string
  group: Group
  weight: number
  title: string
  why: string
  fix: string
  kitHref?: string
  kitLabel?: string
}

const GROUPS: { id: Group; label: string; blurb: string }[] = [
  {
    id: 'cost',
    label: 'Cost and waste',
    blurb: 'Defaults nobody revisited after launch day.',
  },
  {
    id: 'security',
    label: 'Access and secrets',
    blurb: 'The holes that show up on every first audit.',
  },
  {
    id: 'reliability',
    label: 'Backups and deploys',
    blurb: 'What decides whether a bad Friday turns into a bad weekend.',
  },
]

const CHECKS: CheckItem[] = [
  {
    id: 'nat-gateway',
    group: 'cost',
    weight: 6,
    title: 'No idle NAT gateway on a small app',
    why: 'A NAT gateway costs ~$32 to $45/month per AZ before traffic. On small Fargate or App Service setups, public subnets locked down by security groups often do the job for a fraction of the bill.',
    fix: 'Check whether your tasks actually need a fixed outbound IP. If not, remove the NAT gateway and tighten security groups.',
  },
  {
    id: 'staging-off-switch',
    group: 'cost',
    weight: 6,
    title: 'Staging can be scaled down or turned off',
    why: 'Staging sitting on 24/7 doubles your bill for an environment nobody touches at 3 AM.',
    fix: 'Add a single Terraform toggle or nightly schedule to stop staging compute outside working hours.',
  },
  {
    id: 'right-sized-compute',
    group: 'cost',
    weight: 6,
    title: 'CPU and memory match real traffic',
    why: 'I routinely see APIs averaging 2% CPU and databases at 7% while paying for 4 GB containers capped at 2 GB.',
    fix: 'Pull 14-day p95 CPU and memory before resizing. Shrink oversized instances only after access logs confirm traffic spikes are not bot floods.',
  },
  {
    id: 'registry-lifecycle',
    group: 'cost',
    weight: 5,
    title: 'Container registry prunes old images automatically',
    why: 'Unpruned ECR or Artifact Registry repos quietly stack hundreds of old builds and keep billing forever.',
    fix: 'Add a lifecycle policy keeping the last 10 to 20 tagged images and expiring untagged layers after 7 days. Confirm it is not stuck in dry-run mode.',
  },
  {
    id: 'budget-alert',
    group: 'cost',
    weight: 5,
    title: 'Monthly cloud budget alert is active',
    why: 'Without a budget alarm, a runaway loop or bot flood shows up on next month’s credit card bill.',
    fix: 'Set an AWS Budgets / GCP Billing alert at 50%, 80% and 100% of your expected monthly spend.',
  },
  {
    id: 'admin-ports-closed',
    group: 'security',
    weight: 10,
    title: 'Database, admin panels and SSH are not open to 0.0.0.0/0',
    why: 'Internet-exposed Postgres, phpMyAdmin, Redis or SSH ports are the fastest path to a breach.',
    fix: 'Close public ingress immediately. Put admin access behind VPN, Tailscale, SSM Session Manager, or IAP tunnels, then verify from outside.',
  },
  {
    id: 'keyless-cicd',
    group: 'security',
    weight: 9,
    title: 'GitHub Actions deploys via OIDC / WIF, not static keys',
    why: 'Long-lived IAM access keys or service-account JSON files in GitHub Secrets rarely get rotated and often carry admin rights.',
    fix: 'Switch to GitHub OIDC on AWS or Workload Identity Federation on GCP, and lock prod deploys to a reviewed GitHub Environment.',
    kitHref: '/free/keyless-cicd',
    kitLabel: 'Use the free No-Keys CI/CD kit',
  },
  {
    id: 'no-secrets-in-repo',
    group: 'security',
    weight: 9,
    title: 'No live secrets in git history, .env.example or task definitions',
    why: 'Example config files are where live keys hide because people copy them from a working setup. Deleting a file in a new commit leaves it in git history.',
    fix: 'Scan git history, rotate any exposed key immediately, move runtime secrets to Secrets Manager / Secret Manager, and rewrite history with git filter-repo before sharing a repo.',
  },
  {
    id: 'scoped-deploy-role',
    group: 'security',
    weight: 7,
    title: 'Deploy identities have least privilege, not full admin',
    why: 'A console server or CI runner with AdministratorAccess turns any app bug into an account takeover.',
    fix: 'Split Terraform plan (read-only), CI build, and production deploy into separate roles with narrow permissions.',
  },
  {
    id: 'staging-isolated-keys',
    group: 'security',
    weight: 7,
    title: 'Staging uses sandbox payment and API keys, never prod',
    why: 'Sharing production payment or email keys in staging means one QA test moves real money or emails real customers.',
    fix: 'Audit every staging secret against production and enforce an anonymised database copy if staging needs realistic data.',
  },
  {
    id: 'backup-restore-tested',
    group: 'reliability',
    weight: 8,
    title: 'Backups keep at least 7 days and you have restored one',
    why: 'One-day retention misses weekend bugs, and a backup you have never restored into a clean Postgres is only a hope.',
    fix: 'Raise retention to at least 7 days and run a 15-minute quarterly restore drill into a scratch container.',
    kitHref: '/free/postgres-backup',
    kitLabel: 'Use the free Postgres backup kit',
  },
  {
    id: 'backup-dead-mans-switch',
    group: 'reliability',
    weight: 6,
    title: "Backup job pings a dead-man's switch",
    why: 'Backup cron jobs fail silently when a password changes or disk fills. Sending an email on failure does not fire if the job never starts.',
    fix: 'Ping a heartbeat URL only after dump, gzip verify, and upload succeed. Silence becomes the alarm.',
    kitHref: '/free/postgres-backup',
    kitLabel: 'See the 45-line script',
  },
  {
    id: 'iac-imported',
    group: 'reliability',
    weight: 6,
    title: 'Live cloud resources live in Terraform (or IaC) with remote state',
    why: 'Click-ops setups cannot be reproduced, reviewed in PRs, or safely handed over.',
    fix: 'Create a remote state bucket with locking and import live resources until terraform plan shows zero changes before modifying anything.',
  },
  {
    id: 'migrations-before-rollout',
    group: 'reliability',
    weight: 5,
    title: 'Database migrations run before rollout, not on container boot',
    why: 'Running migrations inside container startup lets multiple instances race on schema locks and crashes deploys halfway.',
    fix: 'Run migrations as a single awaited one-off task using the new image inside the VPC, then update the service.',
  },
  {
    id: 'waf-and-alarms',
    group: 'reliability',
    weight: 5,
    title: 'Rate limiting, access logs and basic health alarms are on',
    why: 'Without access logs and alarms, you cannot tell a bot flood or pen test from a real outage until users complain.',
    fix: 'Enable ALB/proxy access logs, add a WAF rate limit on auth endpoints, and wire 5xx / latency / disk alarms to Slack or email.',
  },
]

const MAX_SCORE = CHECKS.reduce((sum, c) => sum + c.weight, 0)

export default function CloudScorecard() {
  const emailRef = useRef<HTMLInputElement>(null)
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const [answers, setAnswers] = useState<Record<string, Answer>>({})
  const [copied, setCopied] = useState(false)
  const [teardownStatus, setTeardownStatus] = useState<'idle' | 'sending' | 'done' | 'error'>(
    'idle'
  )
  const [teardownError, setTeardownError] = useState('')

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current)
    }
  }, [])

  const answeredCount = Object.keys(answers).length
  const totalCount = CHECKS.length

  const { score, flagged, unsure } = useMemo(() => {
    let earned = 0
    const needsFix: CheckItem[] = []
    const unknown: CheckItem[] = []
    for (const c of CHECKS) {
      const a = answers[c.id]
      if (a === 'pass') earned += c.weight
      else if (a === 'fix') needsFix.push(c)
      else if (a === 'unsure') unknown.push(c)
    }
    needsFix.sort((a, b) => b.weight - a.weight)
    unknown.sort((a, b) => b.weight - a.weight)
    return {
      score: Math.round((earned / MAX_SCORE) * 100),
      flagged: needsFix,
      unsure: unknown,
    }
  }, [answers])

  const setAnswer = (id: string, value: Answer) => {
    setAnswers((prev) => {
      const next = { ...prev, [id]: value }
      if (Object.keys(next).length === totalCount && Object.keys(prev).length < totalCount) {
        posthog.capture('cloud_scorecard_completed', {
          total_checks: totalCount,
        })
      }
      return next
    })
    setCopied(false)
  }

  const verdict = useMemo(() => {
    if (answeredCount === 0) {
      return {
        label: 'Not started yet',
        summary: 'Tap Pass, Needs fix, or Not sure on each row to build your fix list.',
      }
    }
    if (flagged.some((c) => c.weight >= 9)) {
      return {
        label: 'High risk items open',
        summary:
          'You have at least one security hole (exposed ports, static CI keys, or live secrets) that should be closed this week before optimizing costs.',
      }
    }
    if (score >= 85 && answeredCount === totalCount) {
      return {
        label: 'Solid baseline',
        summary:
          'Your defaults are in good shape. Keep the quarterly restore drill on the calendar and clean up anything left below.',
      }
    }
    if (score >= 60) {
      return {
        label: 'Good foundation, clear gaps',
        summary:
          'You have the basics right, but a few unchecked defaults are quietly costing you money or recovery time.',
      }
    }
    return {
      label: 'Needs a cleanup sprint',
      summary:
        'Normal for a fast-moving startup. Fix the top three items below in order and you will eliminate most of your risk in two days.',
    }
  }, [answeredCount, flagged, score, totalCount])

  const buildMarkdown = () => {
    const lines = [
      `# Cloud Readiness Scorecard (${score}/100)`,
      `Answered: ${answeredCount}/${totalCount} checks`,
      '',
    ]
    if (flagged.length > 0) {
      lines.push('## Fix first')
      for (const item of flagged) {
        lines.push(`- [ ] **${item.title}** — ${item.fix}`)
      }
      lines.push('')
    }
    if (unsure.length > 0) {
      lines.push('## Verify (marked Not sure)')
      for (const item of unsure) {
        lines.push(`- [ ] **${item.title}** — ${item.why}`)
      }
      lines.push('')
    }
    lines.push('Source: https://ahmedmannai.com/free/cloud-scorecard')
    return lines.join('\n')
  }

  const copyMarkdown = async () => {
    try {
      await navigator.clipboard.writeText(buildMarkdown())
      setCopied(true)
      posthog.capture('cloud_scorecard_copied', {
        score,
        flagged_count: flagged.length,
        unsure_count: unsure.length,
      })
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current)
      copyTimerRef.current = setTimeout(() => setCopied(false), 2000)
    } catch {
      // Ignore clipboard failures
    }
  }

  const requestScorecardTeardown = async (e: React.FormEvent) => {
    e.preventDefault()
    const email = emailRef.current?.value.trim()
    if (!email || teardownStatus === 'sending') return

    setTeardownStatus('sending')
    setTeardownError('')
    posthog.capture('cloud_scorecard_teardown_clicked', {
      score,
      flagged_count: flagged.length,
    })

    try {
      const res = await fetch('/api/teardown', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          track: 'cloud',
          source: 'cloud_scorecard',
          details: buildMarkdown(),
        }),
      })
      const data = await res.json()
      if (!res.ok || data.error) {
        setTeardownStatus('error')
        setTeardownError(data.error || 'That address looks wrong. Try again.')
        return
      }
      if (emailRef.current) emailRef.current.value = ''
      setTeardownStatus('done')
    } catch {
      setTeardownStatus('error')
      setTeardownError('Something broke on my end. Try again in a minute.')
    }
  }

  return (
    <div className="space-y-12">
      {/* Live score strip */}
      <div className={`${CARD} p-6 md:p-8`}>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="text-[15px] font-semibold tabular-nums text-soft">
              {answeredCount} of {totalCount} checked
            </p>
            <div className="mt-1 flex items-baseline gap-3">
              <span className="font-display text-[42px] font-semibold tabular-nums leading-none tracking-[-0.03em] text-ink md:text-[52px]">
                {score}
                <span className="text-[22px] text-soft">/100</span>
              </span>
              <span className="font-display text-[20px] font-semibold text-green">
                {verdict.label}
              </span>
            </div>
            <p className="mt-2.5 max-w-[56ch] text-body">{verdict.summary}</p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={copyMarkdown}
              disabled={answeredCount === 0}
              className={`${BTN_QUIET} disabled:cursor-not-allowed disabled:opacity-50`}
            >
              {copied ? 'Copied Markdown' : 'Copy Markdown report'}
            </button>
            {answeredCount > 0 && (
              <button
                type="button"
                onClick={() => {
                  setAnswers({})
                  setCopied(false)
                }}
                className="focus-ring inline-flex min-h-[44px] items-center rounded-full px-3 text-[15px] font-medium text-soft hover:text-ink"
              >
                Reset
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Groups */}
      {GROUPS.map((group) => {
        const items = CHECKS.filter((c) => c.group === group.id)
        return (
          <section key={group.id}>
            <div className="mb-4">
              <h2 className="font-display text-[26px] font-semibold leading-[1.15] tracking-[-0.02em] text-ink md:text-[32px]">
                {group.label}
              </h2>
              <p className="mt-1 text-soft">{group.blurb}</p>
            </div>

            <ul className="border-t border-line">
              {items.map((item) => {
                const current = answers[item.id]
                return (
                  <li key={item.id} className="border-b border-line py-5 md:py-6">
                    <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
                      <div className="max-w-[58ch]">
                        <h3 className="font-display text-[20px] font-semibold leading-[1.25] tracking-[-0.01em] text-ink">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-[16px] leading-[1.55] text-soft">{item.why}</p>
                      </div>

                      <div
                        className="flex shrink-0 flex-wrap gap-2"
                        role="group"
                        aria-label={item.title}
                      >
                        {(
                          [
                            ['pass', 'Pass'],
                            ['fix', 'Needs fix'],
                            ['unsure', 'Not sure'],
                          ] as [Answer, string][]
                        ).map(([val, label]) => {
                          const active = current === val
                          const activeClasses =
                            val === 'pass'
                              ? 'border-forest bg-forest text-cream'
                              : val === 'fix'
                                ? 'border-[#9B2C2C] bg-[#9B2C2C] text-cream'
                                : 'border-[#8C6214] bg-[#8C6214] text-cream'
                          return (
                            <button
                              key={val}
                              type="button"
                              aria-pressed={active}
                              onClick={() => setAnswer(item.id, val)}
                              className={`focus-ring min-h-[44px] rounded-full border px-4 text-[15px] font-medium transition-[transform,background-color,border-color,color] duration-150 ease-out [-webkit-tap-highlight-color:transparent] motion-safe:active:scale-[0.97] ${
                                active
                                  ? activeClasses
                                  : 'border-line-strong bg-mist-hi text-ink hover:border-ink'
                              }`}
                            >
                              {label}
                            </button>
                          )
                        })}
                      </div>
                    </div>

                    {(current === 'fix' || current === 'unsure') && (
                      <div className="mt-4 rounded-thumb border border-line bg-mist-hi px-4 py-3.5 text-[15px] text-body">
                        <strong className="font-semibold text-ink">Next step:</strong> {item.fix}
                        {item.kitHref && item.kitLabel && (
                          <>
                            {' '}
                            <Link
                              href={item.kitHref}
                              className="font-medium text-green underline decoration-green/40 underline-offset-[4px] hover:text-green-hover"
                            >
                              {item.kitLabel}
                            </Link>
                            .
                          </>
                        )}
                      </div>
                    )}
                  </li>
                )
              })}
            </ul>
          </section>
        )
      })}

      {/* Prioritized action plan */}
      {(flagged.length > 0 || unsure.length > 0) && (
        <section className={`${CARD} p-6 md:p-8`}>
          <h2 className="font-display text-[26px] font-semibold leading-[1.15] tracking-[-0.02em] text-ink md:text-[32px]">
            Your fix order
          </h2>
          <p className="mt-1.5 max-w-[56ch] text-soft">
            Sorted by risk first, then cost. Copy this as Markdown to drop into a GitHub issue or
            send it to me if you want a second pair of eyes.
          </p>

          {flagged.length > 0 && (
            <div className="mt-6">
              <h3 className="text-[15px] font-semibold text-[#9B2C2C]">
                Needs fix ({flagged.length})
              </h3>
              <ol className="mt-3 space-y-3">
                {flagged.map((item, idx) => (
                  <li
                    key={item.id}
                    className="rounded-thumb border border-line bg-mist px-4 py-3.5 text-[16px]"
                  >
                    <p className="font-semibold text-ink">
                      {idx + 1}. {item.title}
                    </p>
                    <p className="mt-1 text-body">{item.fix}</p>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {unsure.length > 0 && (
            <div className="mt-6">
              <h3 className="text-[15px] font-semibold text-soft">
                Worth verifying ({unsure.length})
              </h3>
              <ul className="mt-3 space-y-2.5">
                {unsure.map((item) => (
                  <li
                    key={item.id}
                    className="rounded-thumb border border-line bg-mist px-4 py-3 text-[15px] text-body"
                  >
                    <strong className="font-semibold text-ink">{item.title}:</strong> {item.fix}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-7 space-y-5 border-t border-line pt-6">
            <div>
              <p className="text-[15px] font-semibold text-ink">
                Want a free 10-minute Loom walking through these exact fixes?
              </p>
              <p className="mt-1 text-[15px] text-soft">
                Enter your email. Your flagged list above gets attached automatically.
              </p>
              {teardownStatus === 'done' ? (
                <p className="mt-3 text-[16px] font-semibold text-green">
                  Got your scorecard. I will email you within 24 hours.
                </p>
              ) : (
                <form
                  onSubmit={requestScorecardTeardown}
                  className="mt-3 flex max-w-[460px] flex-col gap-2.5 sm:flex-row"
                >
                  <label htmlFor="scorecard-teardown-email" className="min-w-0 flex-1">
                    <span className="sr-only">Email address</span>
                    <input
                      ref={emailRef}
                      id="scorecard-teardown-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="you@company.com"
                      className="h-12 w-full rounded-full border border-line-strong bg-mist px-5 text-[16px] text-ink placeholder-faint transition-colors duration-150 ease-out focus:border-green focus:outline-none focus:ring-0"
                    />
                  </label>
                  <button
                    type="submit"
                    disabled={teardownStatus === 'sending'}
                    className={`${BTN_PRIMARY} shrink-0 disabled:cursor-default disabled:opacity-75`}
                  >
                    {teardownStatus === 'sending' ? 'Sending...' : 'Send me a Loom'}
                  </button>
                </form>
              )}
              {teardownStatus === 'error' && (
                <p role="alert" className="mt-2 text-[15px] text-[#9B2C2C]">
                  {teardownError}
                </p>
              )}
            </div>

            <div>
              <button type="button" onClick={copyMarkdown} className={BTN_QUIET}>
                {copied ? 'Copied to clipboard' : 'Copy Markdown fix list'}
              </button>
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
