import Link from '@/components/Link'
import { genPageMetadata } from 'app/seo'
import { projects } from '@/data/workData'
import { CloseBand, PageHead, StatusPill, TEXT_LINK, WRAP } from '@/components/ui'

export const metadata = genPageMetadata({
  title: 'Work',
  description:
    'Everything Ahmed Mannai has built, each with its real status: live, on sale, building or shelved.',
})

export default function Work() {
  return (
    <>
      <div className={WRAP}>
        <PageHead
          title="Everything I built."
          sub="Live, on sale, still building or shelved. Each one says which."
        />

        <ul className="border-t border-line">
          {projects.map((p) => (
            <li
              key={p.name}
              className="grid grid-cols-1 gap-x-10 gap-y-3 border-b border-line py-7 md:grid-cols-[minmax(0,1fr)_280px] md:py-9"
            >
              <div>
                <div className="flex flex-wrap items-center gap-x-3.5 gap-y-2">
                  <h2 className="font-display text-[26px] font-semibold leading-[1.15] tracking-[-0.02em] text-ink md:text-[30px]">
                    {p.name}
                  </h2>
                  <StatusPill status={p.status} label={p.statusLabel} />
                </div>
                <p className="mt-2.5 max-w-[58ch] text-body">{p.line}</p>
                {p.href && (
                  <Link href={p.href} className={`${TEXT_LINK} mt-1.5`}>
                    {p.linkLabel}
                  </Link>
                )}
              </div>
              <dl className="grid content-start gap-1.5 text-[15px] md:pt-2">
                <div className="flex gap-3">
                  <dt className="w-14 shrink-0 text-faint">Kind</dt>
                  <dd className="text-soft">{p.kind}</dd>
                </div>
                <div className="flex gap-3">
                  <dt className="w-14 shrink-0 text-faint">When</dt>
                  <dd className="text-soft">{p.when}</dd>
                </div>
                {p.stack && (
                  <div className="flex gap-3">
                    <dt className="w-14 shrink-0 text-faint">Stack</dt>
                    <dd className="text-soft">{p.stack}</dd>
                  </div>
                )}
              </dl>
            </li>
          ))}
        </ul>

        <p className="mt-7 max-w-[60ch] text-[15px] text-soft">
          10+ mobile apps built in five years, 5 of them shipped. Client work is listed without the
          client&rsquo;s name.
        </p>
      </div>
      <CloseBand section="work" />
    </>
  )
}
