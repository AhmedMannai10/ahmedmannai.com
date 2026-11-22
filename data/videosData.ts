export interface Video {
  title: string
  youtubeId: string
  description: string
  publishedAt: string
}

export const videosData: Video[] = [
  {
    title: 'My App Failed: 3 Months of Building, 0 Paying Users',
    youtubeId: 'r4FWame3Gzw',
    description:
      'The SkillScan story: three months of building, zero paying users, and what I am changing about how I ship.',
    publishedAt: '2026-11-20',
  },
  {
    title: 'Flutter USB Serial Tutorial: Talk to Arduino and ESP32',
    youtubeId: 'oKLAJb3WQrk',
    description:
      'Talking to an Arduino or an ESP32 over USB serial from a Flutter app: the plugin, the permissions, and the bytes.',
    publishedAt: '2026-10-16',
  },
  {
    title: 'How to read and write through a serial port with Flutter',
    youtubeId: '4WiH9pf2ULQ',
    description:
      "A hands-on walkthrough of talking to hardware over a serial port from a Flutter app — reading and writing bytes, handling the platform-specific plumbing, and the gotchas that don't show up in the docs.",
    publishedAt: '2022-08-13',
  },
  {
    title: 'I built an app that rates your Calisthenics skills',
    youtubeId: 'ocElt08sIOQ',
    description:
      'Devlog 01 of building SkillScan in the open — week one is app validation: what the thing measures, who it is for, and whether anyone actually wants it.',
    publishedAt: '2026-08-20',
  },
  {
    title: 'I built an app to fix pickup football | coding vlog',
    youtubeId: '05GOL_A7Me4',
    description:
      'A build-in-public look at SportzMe — why pickup football games are a scheduling nightmare, and the app I built to fix it. Real product decisions, real code, no polish.',
    publishedAt: '2026-05-17',
  },
]
