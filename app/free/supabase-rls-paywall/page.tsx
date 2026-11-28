import { ArrowUpRight } from '@/components/Icons'
import Link from '@/components/Link'
import LeadMagnet from '@/components/LeadMagnet'
import { genPageMetadata } from 'app/seo'
import { BTN_QUIET, CARD, CloseBand, Crumb, H2, PageHead, READ, WRAP } from '@/components/ui'
import CodePack, { type CodeFile } from '@/components/free/CodePack'

export const metadata = genPageMetadata({
  title: 'Tamper-Proof Paywall Kit (RevenueCat + Supabase RLS + pgTAP)',
  description:
    'Stop client-side paywall bypasses. Drop-in Supabase entitlements migration, blanket-grant revoke, RevenueCat webhook edge function, and pgTAP tests.',
})

const FILES: CodeFile[] = [
  {
    filename: '00001_entitlements.sql',
    note: 'Mirrors RevenueCat subscription state into Postgres. Authenticated clients can only SELECT their own row; only service_role writes.',
    code: `create table public.entitlements (
  user_id         uuid not null references auth.users(id) on delete cascade,
  entitlement_id  text not null,        -- e.g. 'pro'
  is_active       boolean default false not null,
  product_id      text,
  store           text,                 -- APP_STORE | PLAY_STORE | STRIPE
  expires_at      timestamptz,
  updated_at      timestamptz default now() not null,
  primary key (user_id, entitlement_id)
);

alter table public.entitlements enable row level security;

grant select on public.entitlements to authenticated;
grant all on public.entitlements to service_role;

create policy "Users read own entitlements"
  on public.entitlements for select
  to authenticated
  using ((select auth.uid()) = user_id);

-- Gate any premium table with an exists() check:
-- create policy "Pro members read premium items"
--   on public.premium_items for select
--   to authenticated
--   using (
--     exists (
--       select 1 from public.entitlements e
--       where e.user_id = (select auth.uid())
--         and e.entitlement_id = 'pro'
--         and e.is_active
--         and (e.expires_at is null or e.expires_at > now())
--     )
--   );`,
  },
  {
    filename: '00002_revoke_blanket_grants.sql',
    note: 'RLS is half the story; GRANTs are the other half. Revoke blanket grants first so missing policies throw 42501 permission denied instead of silently affecting 0 rows.',
    code: `revoke all on public.entitlements from anon, authenticated;

-- Clients read their own entitlement state; writes stay server-side.
grant select on public.entitlements to authenticated;`,
  },
  {
    filename: 'revenuecat-webhook/index.ts',
    note: 'Constant-time Authorization check, idempotent upsert on (user_id, entitlement_id), and CANCELLATION kept active until EXPIRATION.',
    code: `import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

function secureEquals(a: string, b: string): boolean {
  const enc = new TextEncoder()
  const ab = enc.encode(a)
  const bb = enc.encode(b)
  if (ab.length !== bb.length) return false
  let diff = 0
  for (let i = 0; i < ab.length; i++) diff |= ab[i] ^ bb[i]
  return diff === 0
}

Deno.serve(async (req) => {
  const secret = Deno.env.get('REVENUECAT_WEBHOOK_SECRET')
  const header = req.headers.get('Authorization') ?? ''
  if (!secret || !secureEquals(header, secret)) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 })
  }

  const { event } = await req.json()
  const appUserId: string = event?.app_user_id ?? ''
  if (!UUID_RE.test(appUserId)) {
    return new Response(JSON.stringify({ skipped: 'non-uuid app_user_id' }), { status: 200 })
  }

  const entitlementIds: string[] =
    event.entitlement_ids ?? (event.entitlement_id ? [event.entitlement_id] : [])
  const deactivating = ['EXPIRATION', 'BILLING_ISSUE', 'SUBSCRIPTION_PAUSED']
  const isActive = !deactivating.includes(event.type)

  const supabase = createClient(
    Deno.env.get('SUPABASE_URL')!,
    Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
  )

  const rows = entitlementIds.map((entitlement_id) => ({
    user_id: appUserId,
    entitlement_id,
    is_active: isActive,
    product_id: event.product_id ?? null,
    store: event.store ?? null,
    expires_at: event.expiration_at_ms ? new Date(event.expiration_at_ms).toISOString() : null,
    updated_at: new Date().toISOString(),
  }))

  const { error } = await supabase
    .from('entitlements')
    .upsert(rows, { onConflict: 'user_id,entitlement_id' })
  if (error) return new Response(JSON.stringify({ error: error.message }), { status: 500 })

  return new Response(JSON.stringify({ ok: true, type: event.type }), { status: 200 })
})`,
  },
  {
    filename: 'tests/entitlements_test.sql',
    note: 'Run with supabase test db in CI. Proves an authenticated user receives SQLSTATE 42501 when trying to grant themselves pro.',
    code: `begin;
select plan(2);

insert into auth.users (id, email)
values ('11111111-1111-1111-1111-111111111111', 'alice@example.com');

set local role authenticated;
set local request.jwt.claim.sub = '11111111-1111-1111-1111-111111111111';

select throws_ok(
  $$
    insert into public.entitlements (user_id, entitlement_id, is_active)
    values ('11111111-1111-1111-1111-111111111111', 'pro', true)
  $$,
  '42501',
  null,
  'authenticated user cannot insert their own entitlement'
);

select is(
  (select count(*)::int from public.entitlements),
  0,
  'entitlements remains empty'
);

select * from finish();
rollback;`,
  },
]

export default function SupabaseRlsPaywallPage() {
  return (
    <>
      <div className={WRAP}>
        <div className={READ}>
          <Crumb parent="Free" href="/free" here="Supabase RLS Paywall Kit" />
          <PageHead
            title="Tamper-proof paywall kit."
            sub="I once found a user in production with pro data and zero purchases because a patched client returned true on isPro. Move the truth into Postgres."
          />

          <section className="space-y-4">
            <h2 className={H2}>How it works</h2>
            <p className="max-w-[60ch] text-body">
              Keep the RevenueCat SDK in your mobile app so the paywall UI stays fast and offline
              friendly. Mirror every webhook event into a locked{' '}
              <code className="rounded bg-panel-sub px-1.5 py-0.5 font-mono text-[14px]">
                public.entitlements
              </code>{' '}
              table so Postgres Row Level Security enforces paid access on every query.
            </p>
          </section>

          <section className="mt-8">
            <CodePack files={FILES} packId="supabase_rls_paywall" />
          </section>

          <LeadMagnet
            label="Free zip bundle"
            title="Download the RevenueCat + Supabase RLS Paywall Kit"
            blurb="Four drop-in files with deploy commands and a pgTAP test you can run in GitHub Actions."
            bullets={[
              '00001_entitlements.sql + 00002_revoke_blanket_grants.sql',
              'revenuecat-webhook/index.ts (constant-time auth, idempotent upsert)',
              'tests/entitlements_test.sql (pgTAP assertions against SQLSTATE 42501)',
            ]}
            fileUrl="/static/free/supabase-rls-paywall-kit.zip"
            fileMeta="ZIP, 3 KB"
            buttonLabel="Get the kit"
            downloadLabel="Download the RLS paywall kit"
            helpNote="Hit a Supabase grants or webhook issue? Reply to the email and I will help you debug it for free."
            section="free_supabase_rls_paywall"
          />

          <section className={`${CARD} mt-12 p-6 md:p-8`}>
            <p className="text-[15px] font-medium text-green">Extracted straight from TanBase</p>
            <h2 className="mt-1.5 font-display text-[24px] font-semibold leading-[1.2] tracking-[-0.02em] text-ink md:text-[28px]">
              Need the full Flutter + Supabase plumbing?
            </h2>
            <p className="mt-2 max-w-[54ch] text-body">
              This migration and webhook come directly from TanBase, along with account deletion,
              force-update gates, multi-device FCM push, RTL smoke tests, and 50+ pgTAP assertions.
            </p>
            <Link
              href="https://www.tanfust.com/store/boilerplates/tanbase"
              className={`${BTN_QUIET} group mt-5 gap-1.5`}
            >
              <span>See TanBase on tanfust.com</span>
              <ArrowUpRight
                size={14}
                className="transition-transform duration-150 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </section>
        </div>
      </div>

      <CloseBand section="free_supabase_rls_paywall" />
    </>
  )
}
