import type { Status } from './homeData'

// Every project on /apps. Facts come from marketing/knowledge/projects/*.md
// (read Nov 22, 2026). Status labels must stay true. Client work carries no
// client, plant or brand name. No commit counts (Ahmed, Nov 21).

export type Project = {
  name: string
  status: Status
  statusLabel: string
  line: string
  when: string
  stack?: string
  kind: 'Own product' | 'Open source' | 'Client work' | 'Tool'
  href?: string
  linkLabel?: string
}

export const projects: Project[] = [
  {
    name: 'SkillScan',
    status: 'live',
    statusLabel: 'Live on the App Store',
    line: 'AI that judges a planche hold by the gymnastics rulebook, down to the second.',
    when: '2026',
    stack: 'Flutter, FastAPI, MediaPipe, Supabase',
    kind: 'Own product',
    href: '/apps/skillscan',
    linkLabel: 'Read the case study',
  },
  {
    name: 'TanBase',
    status: 'sale',
    statusLabel: 'On sale, $79',
    line: 'A Flutter and Supabase starter kit with auth, paywalls checked on the server, push and three languages already done.',
    when: '2026',
    stack: 'Flutter, Supabase, RevenueCat',
    kind: 'Own product',
    href: 'https://www.tanfust.com/store/boilerplates/tanbase',
    linkLabel: 'See it on tanfust.com',
  },
  {
    name: 'Tannya',
    status: 'building',
    statusLabel: 'Building',
    line: 'AI that finds clothes from local brands. Co-founded with Wassim.',
    when: '2026',
    kind: 'Own product',
    href: 'https://tannya.app',
    linkLabel: 'See it on tannya.app',
  },
  {
    name: 'A factory production app',
    status: 'live',
    statusLabel: 'Live',
    line: "A plant manager's production workbook, turned into a web app: shift entry, yield, materials, planning, Excel export. Real data from its first week.",
    when: '2026',
    stack: 'Next.js, Postgres, Drizzle',
    kind: 'Client work',
  },
  {
    name: 'Lamplight',
    status: 'building',
    statusLabel: 'Beta built, not submitted',
    line: 'A sleep diary and a six-week program for insomnia, built on TanBase in three days.',
    when: '2026',
    stack: 'Flutter, Supabase, HealthKit',
    kind: 'Own product',
  },
  {
    name: 'USB serial for Flutter',
    status: 'live',
    statusLabel: 'Open source',
    line: 'A maintained fork of an abandoned Android USB serial plugin, fixed for modern Android. It backs my hardware tutorials.',
    when: '2026',
    stack: 'Dart, Kotlin',
    kind: 'Open source',
    href: 'https://github.com/AhmedMannai10/usb_serial_for_android',
    linkLabel: 'See it on GitHub',
  },
  {
    name: 'editkit',
    status: 'building',
    statusLabel: 'In use',
    line: 'A video editor driven by code: edit lists in YAML, rendered with ffmpeg. It has cut every video on my channel since October. Written with coding agents from my feedback.',
    when: '2026',
    stack: 'Python, ffmpeg, whisper.cpp',
    kind: 'Tool',
  },
  {
    name: 'Kawer',
    status: 'shelved',
    statusLabel: 'Shelved',
    line: 'A pickup-football app. Five months on the first version, which never shipped, then rebuilt from scratch in nine agent sessions. Its plumbing became TanBase.',
    when: '2025 to 2026',
    stack: 'Flutter, Supabase, PostGIS',
    kind: 'Own product',
  },
  {
    name: 'ShipBlock',
    status: 'shelved',
    statusLabel: 'Shelved',
    line: 'A focus app for engineers: commit to one block of deep work, then log whether you shipped.',
    when: '2026',
    stack: 'Flutter',
    kind: 'Own product',
  },
]

// Posts that stay online at their URLs but leave the Writing index (brief, #8).
export const hiddenFromWritingIndex = [
  'embed-youtube-video-to-react-tailwind-css',
  'the-cult-of-done',
  'linux-basics',
  'shell-scripting-guide',
  'switching-between-workspaces-in-windows-like-i3wm',
  'building-new-mobile-app',
  'claude-skills-that-will-change-how-you-build',
]
