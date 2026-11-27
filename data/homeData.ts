// Homepage content. Every number here comes from verified history in the repo
// and knowledge notes; none is invented or rounded up. Status labels stay true:
// Kawer/SportzMe never shipped, and only SkillScan has a full case study.

export type Status = 'live' | 'sale' | 'building' | 'shelved'

export const STATUS_DOT: Record<Status, string> = {
  live: '#1E9E5A',
  sale: '#2F6FEB',
  building: '#C98A12',
  shelved: '#8A948F',
}

export type Proof = { value: string; ring?: string; label: string }

export const proof: Proof[] = [
  { value: '10+ built,', ring: '5 shipped', label: 'mobile apps in five years' },
  { value: '+58% users', label: "on a Swiss retailer's Black Friday checkout" },
  { value: '50% fewer crashes', label: 'cut on a live consumer mobile app' },
  { value: '3 clouds', label: 'GCP, Azure and AWS in production' },
]

export type ServiceOffer = {
  id: string
  audience: string
  title: string
  tag: string
  summary: string
  deliverables: string[]
  ctaLabel: string
  ctaHref: string
  featured?: boolean
  note?: string[]
}

export const services: ServiceOffer[] = [
  {
    id: 'build',
    audience: 'For founders & startups',
    title: '0 → 1 product build',
    tag: 'Flutter · Supabase · Launch',
    summary:
      'Take a mobile product from an empty repo to App Store approval — built by the same engineer who owns the backend and cloud.',
    deliverables: [
      'End-to-end Flutter iOS & Android app',
      'Supabase, Postgres RLS & server-verified paywalls',
      'App Store submission and review navigation',
    ],
    ctaLabel: 'Discuss a build',
    ctaHref: '/book?topic=build',
  },
  {
    id: 'cloud',
    audience: 'For teams already live',
    title: 'Cloud & performance hardening',
    tag: 'AWS, GCP & Azure · Terraform',
    summary:
      'Stop losing users to slow checkouts, crashing apps, fragile deploys, or creeping cloud bills before your next traffic spike.',
    deliverables: [
      'Keyless OIDC CI/CD and reproducible Terraform',
      "Automated Postgres backups with a dead-man's switch",
      'Load testing, crash reduction & real-user monitoring',
    ],
    ctaLabel: 'Harden your stack',
    ctaHref: '/book?topic=cloud',
  },
  {
    id: 'teardown',
    audience: 'Zero-call starting point',
    title: 'Free 10-minute Loom teardown',
    tag: '5 spots a month · Free',
    summary:
      "Not ready to jump on a call? Send your AWS/GCP setup or Flutter app and I'll record a 10-minute walkthrough with the top three fixes.",
    deliverables: [
      'Custom 10-minute Loom reviewing your real setup',
      'Concrete 48-hour fix order vs. what can wait',
      'No pitch, no calendar invite required',
    ],
    ctaLabel: 'Claim a free spot',
    ctaHref: '#teardown',
    featured: true,
    note: ['5 spots a month.', 'no pitch.'],
  },
]

type Pic =
  | { kind: 'screens'; images: { src: string; alt: string; width: number; height: number }[] }
  | { kind: 'icon'; src: string; alt: string }
  | { kind: 'wide'; src: string; alt: string; width: number; height: number }
  | { kind: 'kit'; icon: string; alt: string; price: string; modules: string[] }
  | { kind: 'system'; stack: string; modules: { label: string; detail: string }[] }

export type CaseStudy = {
  name: string
  status: Status
  statusLabel: string
  line: string
  href?: string // no href: the tile has no link
  linkLabel?: string // defaults to "Read the case study"
  secondaryHref?: string
  secondaryLabel?: string
  size: 'big' | 'small' | 'half'
  note?: string[] // handwritten, one entry per line
  pic: Pic
}

const IMG = '/static/images/home'

// Only SkillScan has a full case study. TanBase links to its store page on
// tanfust.com, Tannya to tannya.app, and client work carries no client or plant name.
export const caseStudies: CaseStudy[] = [
  {
    name: 'SkillScan',
    status: 'live',
    statusLabel: 'Live on the App Store',
    line: 'AI that judges a planche hold by the FIG gymnastics rulebook, down to the second.',
    href: '/apps/skillscan',
    linkLabel: 'Read the case study',
    secondaryHref:
      'https://apps.apple.com/app/apple-store/id6798774491?pt=129245981&ct=ahmedmannai&mt=8',
    secondaryLabel: 'App Store',
    size: 'big',
    note: ['4 App Store reviews.', 'live since Sep 4.'],
    pic: {
      kind: 'screens',
      images: [
        { src: `${IMG}/ss1.png`, alt: 'SkillScan result screen', width: 508, height: 1100 },
        { src: `${IMG}/ss2.png`, alt: 'SkillScan athlete file', width: 508, height: 1100 },
      ],
    },
  },
  {
    name: 'TanBase',
    status: 'sale',
    statusLabel: 'On sale · $79',
    line: "The Flutter & Supabase starter kit I wish I'd had ten apps ago — auth, RLS paywalls, push and three languages done.",
    href: 'https://www.tanfust.com/store/boilerplates/tanbase-mobile',
    linkLabel: 'Buy for $79 on tanfust.com',
    size: 'small',
    pic: {
      kind: 'kit',
      icon: `${IMG}/tanbase-icon.png`,
      alt: 'TanBase app icon',
      price: '$79',
      modules: [
        'Auth + OAuth flows ready',
        'Server-verified RevenueCat + RLS',
        'Push notifications & 3 languages',
        'Extracted from 10 Flutter apps',
      ],
    },
  },
  {
    name: 'Tannya',
    status: 'building',
    statusLabel: 'Building now',
    line: 'AI that finds clothes from local brands. Co-founded with Wassim and shipped in public.',
    href: 'https://tannya.app',
    linkLabel: 'See it on tannya.app',
    size: 'half',
    note: ['building now', 'with Wassim.'],
    pic: { kind: 'icon', src: `${IMG}/tannya.png`, alt: 'Tannya app icon' },
  },
  {
    name: 'Factory production system',
    status: 'live',
    statusLabel: 'Live · Client work',
    line: "A plant manager's Excel workbook turned into a live web app — real production data from week one.",
    href: '/apps',
    linkLabel: 'See all client & product work',
    size: 'half',
    note: ['real factory data', 'from week one.'],
    pic: {
      kind: 'system',
      stack: 'Next.js · Postgres · Drizzle',
      modules: [
        { label: 'Shift entry', detail: 'Replaced manual spreadsheets' },
        { label: 'Yield & materials', detail: 'Live floor visibility' },
        { label: 'Production planning', detail: 'Daily run scheduling' },
        { label: 'Excel export', detail: 'Zero disruption to reporting' },
      ],
    },
  },
]

export const alsoBuilt =
  'Kawer (shelved — its plumbing became TanBase), Lamplight, ShipBlock, a maintained USB serial plugin for Flutter, and editkit.'

export const featuredFreeSlugs = [
  'cloud-scorecard',
  'app-store-checklist',
  'keyless-cicd',
  'supabase-rls-paywall',
]

export type Role = { when: string; title: string; org: string; outcomes: string[]; now?: boolean }

export const roles: Role[] = [
  {
    when: 'Mar 2026 to now',
    title: 'Software and cloud engineer',
    org: '1MoreThing Ventures',
    now: true,
    outcomes: [
      'Own deploys and cloud for several products on GCP, Azure and AWS',
      "Keyless CI, backups with a dead-man's switch, rollouts with rollback",
      'Shipped a production RAG assistant in Arabic with voice',
    ],
  },
  {
    when: 'May 2024 to Feb 2026',
    title: 'Performance consultant',
    org: 'QimInfo',
    outcomes: [
      "58% more concurrent users on a Swiss retailer's Black Friday checkout",
      "Cut a consumer app's crash rate in half",
      'Real-user monitoring for mobile apps under load',
    ],
  },
  {
    when: '2023 to now',
    title: 'Freelance engineer',
    org: 'A factory client',
    outcomes: [
      'A weighing kiosk, an ESP32 sensor logger, a vehicle-tracking MVP, and the apps that talk to them',
    ],
  },
  {
    when: '2023',
    title: 'BSc Computer Science',
    org: 'Faculty of Sciences of Sfax',
    outcomes: ['Software engineering and cloud infrastructure. Azure Fundamentals certified'],
  },
]

export const skills: { heading: string; items: string[] }[] = [
  {
    heading: 'Deep, years of it',
    items: [
      'Flutter apps end to end',
      'Supabase and Postgres RLS',
      'Terraform on GCP, Azure and AWS',
      'Apps that talk to hardware',
    ],
  },
  {
    heading: 'Built and shipped',
    items: [
      'Pose estimation',
      'RAG in production, Arabic and voice',
      'Load tests and real-user monitoring',
      'App Store review',
    ],
  },
  {
    heading: 'Working knowledge',
    items: [
      'Edge AI on Jetson boxes',
      'Building with coding agents',
      'Validation and cold outreach',
    ],
  },
]

export type Product = {
  name: string
  line: string
  icon: string
  cta?: { label: string; href: string }
}

// Retained for compatibility; homepage now unifies products into the flagship showcase.
export const products: Product[] = [
  {
    name: 'TanBase',
    line: 'Start your Flutter app with the boring 80% done.',
    icon: `${IMG}/tanbase-icon.png`,
    cta: {
      label: 'Buy for $79',
      href: 'https://www.tanfust.com/store/boilerplates/tanbase-mobile',
    },
  },
  {
    name: 'SkillScan',
    line: 'Film a planche. Get the seconds that count.',
    icon: `${IMG}/skillscan-icon.png`,
    cta: {
      label: 'Get it on the App Store',
      href: 'https://apps.apple.com/app/apple-store/id6798774491?pt=129245981&ct=ahmedmannai&mt=8',
    },
  },
  {
    name: 'Tannya',
    line: 'Find clothes from local brands with AI.',
    icon: `${IMG}/tannya.png`,
  },
]

// The three best posts, in this order (brief: the blog is curated).
export const featuredPostSlugs = [
  'flutter-app-store-rejections',
  'terraform-azure-everything-I-keep-needing',
  'flutter-serial-port',
]

export const portrait = `${IMG}/portrait.jpg`
// 64px, pre-blurred copy for the glow behind the portrait (.halo). The CSS blur
// hides the size, and it is under 1 KB instead of the 290 KB original.
export const portraitGlow = `${IMG}/portrait-glow.jpg`
