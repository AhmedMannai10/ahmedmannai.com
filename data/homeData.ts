// Homepage content (redesign brief, marketing/site/BRIEF.md). Every number here
// comes from marketing/knowledge/ME.md; none is written from memory. Status
// labels must stay true: SportzMe/Kawer never shipped.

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
  { value: '3 clouds', label: 'GCP, Azure and AWS in production' },
  { value: '58% more users', label: "on a retailer's Black Friday checkout" },
]

type Pic =
  | { kind: 'screens'; images: { src: string; alt: string; width: number; height: number }[] }
  | { kind: 'icon'; src: string; alt: string }
  | { kind: 'wide'; src: string; alt: string; width: number; height: number }

export type CaseStudy = {
  name: string
  status: Status
  statusLabel: string
  line: string
  href?: string // no href: the tile has no link
  linkLabel?: string // defaults to "Read the case study"
  size: 'big' | 'small' | 'half'
  note?: string[] // handwritten, one entry per line
  pic: Pic
}

const IMG = '/static/images/home'

// Only SkillScan has a case study (decided Nov 21). TanBase links to its landing page
// on tanfust.com, Tannya to tannya.app, and Kawer has no link.
export const caseStudies: CaseStudy[] = [
  {
    name: 'SkillScan',
    status: 'live',
    statusLabel: 'Live on the App Store',
    line: 'AI that judges a planche hold by the gymnastics rulebook, down to the second.',
    href: '/apps/skillscan',
    size: 'big',
    note: ['rejected twice.', 'live since Sep 4.'],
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
    statusLabel: 'On sale, $79',
    line: "The Flutter and Supabase starter kit I wish I'd had ten apps ago.",
    href: 'https://www.tanfust.com/store/boilerplates/tanbase',
    linkLabel: 'See it on tanfust.com',
    size: 'small',
    pic: {
      kind: 'screens',
      images: [
        { src: `${IMG}/tanbase-home.png`, alt: 'TanBase home screen', width: 507, height: 1100 },
      ],
    },
  },
  {
    name: 'Tannya',
    status: 'building',
    statusLabel: 'Building',
    line: 'AI that finds clothes from local brands. Co-founded with Wassim.',
    href: 'https://tannya.app',
    linkLabel: 'See it on tannya.app',
    size: 'half',
    pic: { kind: 'icon', src: `${IMG}/tannya.png`, alt: 'Tannya app icon' },
  },
  {
    name: 'Kawer',
    status: 'shelved',
    statusLabel: 'Shelved',
    line: 'Five months on a pickup-football app.',
    size: 'half',
    note: ['never shipped.', 'its plumbing', 'became TanBase.'],
    pic: {
      kind: 'wide',
      src: `${IMG}/kawer.png`,
      alt: 'Kawer landing page',
      width: 1400,
      height: 654,
    },
  },
]

export const alsoBuilt =
  'Lamplight, a factory production app, ShipBlock, a USB serial plugin, a video editor.'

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

// TanBase Mobile is the Flutter cut sold at $79 (tanfust.com, checked Nov 21, 2026).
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
