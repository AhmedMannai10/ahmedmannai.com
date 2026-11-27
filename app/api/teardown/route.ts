import { NextRequest, NextResponse } from 'next/server'
import { PostHogClient } from '../../../lib/posthog-server'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const TRACKS = new Set(['cloud', 'mobile', 'both'])

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()

    // Simple honeypot for spam bots: silently acknowledge without forwarding.
    if (typeof body?.company === 'string' && body.company.trim().length > 0) {
      return NextResponse.json({ ok: true })
    }

    const email = typeof body?.email === 'string' ? body.email.trim() : ''
    const track = typeof body?.track === 'string' && TRACKS.has(body.track) ? body.track : 'cloud'
    const url = typeof body?.url === 'string' ? body.url.trim().slice(0, 240) : ''
    const details = typeof body?.details === 'string' ? body.details.trim().slice(0, 2000) : ''

    if (!EMAIL_RE.test(email)) {
      return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 })
    }
    if (details.length < 10) {
      return NextResponse.json(
        { error: 'Add a sentence or two about what you want me to look at.' },
        { status: 400 }
      )
    }

    const posthog = PostHogClient()
    const distinctId = `teardown:${email}`
    posthog.capture({
      distinctId,
      event: 'free_teardown_submitted',
      properties: {
        email,
        track,
        url: url || undefined,
        details_length: details.length,
        details_preview: details.slice(0, 800),
      },
    })

    const apiKey = process.env.LOOPS_API_KEY
    if (!apiKey) {
      await posthog.shutdown()
      return NextResponse.json(
        { error: 'Form service is not configured yet. Please email me directly below.' },
        { status: 500 }
      )
    }

    // Ensure contact exists in Loops and tag source as free_teardown.
    await fetch('https://app.loops.so/api/v1/contacts/update', {
      method: 'PUT',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email,
        subscribed: true,
        source: 'free_teardown',
      }),
    })

    // Fire a Loops event carrying the teardown request fields so a Loop can
    // notify you and send an automatic acknowledgement.
    const eventRes = await fetch('https://app.loops.so/api/v1/events/send', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email,
        eventName: 'teardown_requested',
        eventProperties: {
          track,
          url: url || 'none',
          details: details.slice(0, 500),
        },
      }),
    })

    if (!eventRes.ok) {
      const errData = await eventRes.json().catch(() => ({}))
      posthog.capture({
        distinctId,
        event: 'free_teardown_failed',
        properties: { status: eventRes.status },
      })
      await posthog.shutdown()
      return NextResponse.json(
        { error: errData.message || 'Could not submit right now. Please email me directly below.' },
        { status: 502 }
      )
    }

    await posthog.shutdown()
    return NextResponse.json({ ok: true })
  } catch (error) {
    const posthog = PostHogClient()
    posthog.captureException(error, 'teardown:error')
    await posthog.shutdown()
    return NextResponse.json(
      { error: 'Something broke on my end. Please email me directly below.' },
      { status: 500 }
    )
  }
}
