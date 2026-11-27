export type FreeCategory = 'cloud' | 'mobile'

export type FreeResource = {
  slug: string
  category: FreeCategory
  kind: string
  title: string
  line: string
  meta: string
  href: string
  cta: string
  featured?: boolean
}

export const freeResources: FreeResource[] = [
  {
    slug: 'cloud-scorecard',
    category: 'cloud',
    kind: 'Interactive tool',
    title: 'Startup Cloud Bill & Security Scorecard',
    line: 'Fifteen checks from real AWS, GCP and Azure accounts. Flag what applies, get a score and a prioritized fix list you can paste into an issue.',
    meta: '2 min, runs in your browser',
    href: '/free/cloud-scorecard',
    cta: 'Run the scorecard',
    featured: true,
  },
  {
    slug: 'keyless-cicd',
    category: 'cloud',
    kind: 'Terraform + YAML kit',
    title: 'No-Keys CI/CD Kit (AWS & GCP)',
    line: 'Stop pasting static cloud keys into GitHub Secrets. Copy-paste Terraform and workflows for AWS OIDC with prod approval and GCP Workload Identity Federation.',
    meta: 'Terraform + GitHub Actions zip',
    href: '/free/keyless-cicd',
    cta: 'Get the kit',
  },
  {
    slug: 'postgres-backup',
    category: 'cloud',
    kind: 'Script + runbook',
    title: "45-Line Postgres Backup + Dead-Man's Switch",
    line: 'A backup you have never restored is a hope. Dump, verify the gzip, upload to object storage, and ping a healthcheck URL so silence is the alarm.',
    meta: 'Shell + Dockerfile + restore drill',
    href: '/free/postgres-backup',
    cta: 'Get the kit',
  },
  {
    slug: 'app-store-checklist',
    category: 'mobile',
    kind: 'Interactive tool',
    title: 'Flutter App Store Pre-Submission Checklist',
    line: 'Seven rejection rules I hit or prevented on real iOS releases, with copyable Resolution Center reply templates and the 375x667 iPad overflow test.',
    meta: 'Checklist + reply templates + PDF',
    href: '/free/app-store-checklist',
    cta: 'Open the checklist',
    featured: true,
  },
  {
    slug: 'supabase-rls-paywall',
    category: 'mobile',
    kind: 'SQL + Edge Function',
    title: 'Tamper-Proof Paywall Kit (RevenueCat + Supabase RLS)',
    line: 'A patched client can fake a screen. It cannot fake a Postgres policy. Drop-in entitlements table, blanket-grant revoke, webhook handler and pgTAP tests.',
    meta: 'SQL + Deno + pgTAP zip',
    href: '/free/supabase-rls-paywall',
    cta: 'Get the kit',
  },
  {
    slug: 'flutter-hardware',
    category: 'mobile',
    kind: 'Repos + cheat sheet',
    title: 'Flutter + Hardware Starter Kit (USB, WiFi & BLE)',
    line: 'Android 12 and 14 USB serial fork, a single BoardLink interface for WiFi and BLE, the Vendor ID hex-to-decimal table, and the five-minute ESP32 debug table.',
    meta: 'MIT repos + reference tables',
    href: '/free/flutter-hardware',
    cta: 'Open the kit',
  },
]

export const TEARDOWN_MAILTO =
  'mailto:ahmedmannai.com@gmail.com?subject=Free%2010-minute%20teardown&body=What%20I%27m%20building%3A%0A%0ATrack%20(Cloud%20%2F%20Flutter%20App%20Store)%3A%0A%0AWhat%20is%20slowing%20us%20down%20or%20what%20I%27d%20like%20checked%3A%0A'
