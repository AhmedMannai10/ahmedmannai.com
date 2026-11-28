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
  { value: '+58% users', label: 'Black Friday checkout load' },
  { value: '−50% crashes', label: 'on a live consumer app' },
  { value: '3 clouds', label: 'GCP, Azure & AWS' },
]

export type ServiceOffer = {
  id: string
  audience: string
  title: string
  summary: string
  tags: string[]
  ctaLabel: string
  ctaHref: string
  featured?: boolean
  note?: string[]
}

export const services: ServiceOffer[] = [
  {
    id: 'build',
    audience: '0 → 1 founders',
    title: 'Product build',
    summary: 'Empty repo to App Store approval — app, backend, and paywalls owned end to end.',
    tags: ['Flutter', 'Supabase RLS', 'App Review'],
    ctaLabel: 'Discuss a build',
    ctaHref: '/book?topic=build',
  },
  {
    id: 'cloud',
    audience: 'Live teams',
    title: 'Cloud & performance',
    summary: 'Fix slow checkouts, crashes, fragile deploys, and cloud spend before traffic hits.',
    tags: ['Terraform', 'Keyless CI', 'Load & perf'],
    ctaLabel: 'Harden your stack',
    ctaHref: '/book?topic=cloud',
  },
  {
    id: 'teardown',
    audience: 'No call needed · 10 min',
    title: 'Loom teardown',
    summary: 'Send your cloud setup or Flutter app. Get the top 3 fixes on video in 24 hours.',
    tags: ['5 spots / mo', '24h video', 'Top 3 fixes'],
    ctaLabel: 'Claim a free spot',
    ctaHref: '#teardown',
    featured: true,
    note: ['free.', 'no pitch.'],
  },
]

type Pic =
  | { kind: 'screens'; images: { src: string; alt: string; width: number; height: number }[] }
  | { kind: 'icon'; src: string; alt: string }
  | { kind: 'wide'; src: string; alt: string; width: number; height: number }
  | { kind: 'kit'; icon: string; alt: string; stack: string; modules: string[] }
  | { kind: 'system'; stack: string; modules: { label: string; detail: string }[] }

export type CaseStudy = {
  name: string
  status: Status
  statusLabel: string
  line: string
  href?: string
  linkLabel?: string
  secondaryHref?: string
  secondaryLabel?: string
  size: 'big' | 'small' | 'half'
  note?: string[]
  pic: Pic
}

const IMG = '/static/images/home'

export const caseStudies: CaseStudy[] = [
  {
    name: 'SkillScan',
    status: 'live',
    statusLabel: 'Live on iOS',
    line: 'AI gymnastics judge for planche holds, down to the second.',
    href: '/apps/skillscan',
    linkLabel: 'Case study',
    secondaryHref:
      'https://apps.apple.com/app/apple-store/id6798774491?pt=129245981&ct=ahmedmannai&mt=8',
    secondaryLabel: 'App Store',
    size: 'big',
    note: ['4 reviews.', 'live Sep 4.'],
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
    line: 'Flutter & Supabase starter kit extracted from 10 apps.',
    href: 'https://www.tanfust.com/store/boilerplates/tanbase-mobile',
    linkLabel: 'Buy for $79',
    size: 'small',
    pic: {
      kind: 'kit',
      icon: `${IMG}/tanbase-icon.png`,
      alt: 'TanBase app icon',
      stack: 'Flutter · Supabase',
      modules: ['Auth + OAuth', 'RevenueCat + RLS', 'Push & 3 languages'],
    },
  },
  {
    name: 'Tannya',
    status: 'building',
    statusLabel: 'Building',
    line: 'AI fashion discovery for local brands.',
    href: 'https://tannya.app',
    linkLabel: 'tannya.app',
    size: 'half',
    note: ['with Wassim.'],
    pic: { kind: 'icon', src: `${IMG}/tannya.png`, alt: 'Tannya app icon' },
  },
  {
    name: 'Factory production app',
    status: 'live',
    statusLabel: 'Live · Client',
    line: 'Excel plant workbook turned into a live web app.',
    href: '/apps',
    linkLabel: 'All work',
    size: 'half',
    note: ['live week one.'],
    pic: {
      kind: 'system',
      stack: 'Next.js · Postgres',
      modules: [
        { label: 'Shift entry', detail: 'Floor data' },
        { label: 'Yield', detail: 'Live tracking' },
        { label: 'Planning', detail: 'Daily runs' },
        { label: 'Excel export', detail: 'One click' },
      ],
    },
  },
]

export const alsoBuilt = 'Kawer, Lamplight, ShipBlock, USB serial plugin, editkit.'

export const featuredFreeSlugs = [
  'cloud-scorecard',
  'app-store-checklist',
  'keyless-cicd',
  'supabase-rls-paywall',
]

export type TrackRecordRow = {
  org: string
  role: string
  impact: string
  when: string
  now?: boolean
}

export const trackRecord: TrackRecordRow[] = [
  {
    org: '1MoreThing Ventures',
    role: 'Software & Cloud',
    impact: 'GCP, Azure & AWS · Arabic voice RAG',
    when: '2026–now',
    now: true,
  },
  {
    org: 'QimInfo',
    role: 'Performance Consultant',
    impact: '+58% Black Friday load · −50% crashes',
    when: '2024–2026',
  },
  {
    org: 'Factory Client',
    role: 'Freelance Engineer',
    impact: 'Kiosk, ESP32 logger & live production app',
    when: '2023–now',
  },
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

export const featuredPostSlugs = [
  'flutter-app-store-rejections',
  'terraform-azure-everything-I-keep-needing',
  'flutter-serial-port',
]

export const portrait = `${IMG}/portrait.jpg`
export const portraitGlow = `${IMG}/portrait-glow.jpg`
