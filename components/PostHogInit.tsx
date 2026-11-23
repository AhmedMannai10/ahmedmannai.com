'use client'

import { useEffect } from 'react'
import posthog from '../lib/posthog-browser'

export default function PostHogInit() {
  useEffect(() => {
    posthog.init(process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN!, {
      api_host: '/ingest',
      ui_host: process.env.NEXT_PUBLIC_POSTHOG_HOST,
      defaults: '2026-05-30',
      capture_exceptions: true,
      // No surveys on the site. Skips loading surveys.js (about 49 KB) on first view.
      disable_surveys: true,
      debug: process.env.NODE_ENV === 'development',
    })
  }, [])

  return null
}
