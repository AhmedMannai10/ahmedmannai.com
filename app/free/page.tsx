import { ArrowRight } from '@/components/Icons'
import Link from '@/components/Link'
import { genPageMetadata } from 'app/seo'
import { freeResources, type FreeResource } from '@/data/freeData'
import { BTN_QUIET, CARD, CloseBand, H2, PageHead, WRAP } from '@/components/ui'
import TeardownBanner from '@/components/free/TeardownBanner'

export const metadata = genPageMetadata({
  title: 'Free tools and kits',
  description:
    'Free interactive checklists, Terraform modules, Postgres backup scripts, and Flutter + Supabase kits extracted from real production apps.',
})

function ResourceCard({ item }: { item: FreeResource }) {
  return (
    <article
      className={`${CARD} flex flex-col items-start p-6 transition-colors duration-150 ease-out hover:border-ink/[0.18]`}
    >
      <p className="text-[15px] font-medium text-green">{item.kind}</p>
      <h3 className="mt-2 font-display text-[22px] font-semibold leading-[1.2] tracking-[-0.015em] text-ink">
        {item.title}
      </h3>
      <p className="mt-2.5 flex-1 text-[16px] leading-[1.55] text-soft">{item.line}</p>
      <p className="mt-4 text-[15px] text-soft">{item.meta}</p>
      <Link href={item.href} className={`${BTN_QUIET} group mt-4 gap-1.5`}>
        <span>{item.cta}</span>
        <ArrowRight
          size={14}
          className="transition-transform duration-150 ease-out group-hover:translate-x-0.5"
        />
      </Link>
    </article>
  )
}

export default function FreeHubPage() {
  const cloud = freeResources.filter((r) => r.category === 'cloud')
  const mobile = freeResources.filter((r) => r.category === 'mobile')

  return (
    <>
      <div className={WRAP}>
        <PageHead
          title="Free tools and kits."
          sub="Extracted from real cloud accounts and shipped Flutter apps. Take whatever saves you a day, and email me if you hit a snag."
        />

        <section aria-labelledby="cloud-heading">
          <div className="mb-6">
            <h2 id="cloud-heading" className={H2}>
              Cloud and infrastructure
            </h2>
            <p className="mt-2 max-w-[54ch] text-soft">
              Terraform, GitHub Actions OIDC, backups and cost checks for small teams running on
              AWS, GCP or Azure.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-[18px] md:grid-cols-3">
            {cloud.map((item) => (
              <ResourceCard key={item.slug} item={item} />
            ))}
          </div>
        </section>

        <section aria-labelledby="mobile-heading" className="pt-[64px] md:pt-[88px]">
          <div className="mb-6">
            <h2 id="mobile-heading" className={H2}>
              Mobile development
            </h2>
            <p className="mt-2 max-w-[54ch] text-soft">
              Flutter, Supabase RLS, App Store review playbooks and hardware serial code from ten
              apps over five years.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-[18px] md:grid-cols-3">
            {mobile.map((item) => (
              <ResourceCard key={item.slug} item={item} />
            ))}
          </div>
        </section>

        <TeardownBanner section="free_hub" />
      </div>

      <CloseBand section="free" />
    </>
  )
}
