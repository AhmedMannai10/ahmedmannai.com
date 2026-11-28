import Link from '@/components/Link'
import { slug } from 'github-slugger'
import tagData from 'app/tag-data.json'
import { genPageMetadata } from 'app/seo'
import { PageHead, TEXT_LINK, WRAP } from '@/components/ui'

export const metadata = genPageMetadata({
  title: 'Topics',
  description:
    'Browse the writing by topic: Flutter, App Store review, Terraform and Azure, coding agents, indie products.',
})

export default async function Page() {
  const tagCounts = tagData as Record<string, number>
  const sortedTags = Object.keys(tagCounts).sort(
    (a, b) => tagCounts[b] - tagCounts[a] || a.localeCompare(b)
  )

  return (
    <div className={`${WRAP} pb-[72px] md:pb-[112px]`}>
      <PageHead title="Topics." sub="Everything I've written, by subject. Busiest first." />

      {sortedTags.length === 0 ? (
        <p className="text-soft">No topics yet.</p>
      ) : (
        <ul className="flex flex-wrap gap-2.5">
          {sortedTags.map((t) => (
            <li key={t}>
              <Link
                href={`/tags/${slug(t)}`}
                aria-label={`Posts about ${t}`}
                className="focus-ring inline-flex min-h-[44px] items-center gap-2 rounded-full border border-line-strong bg-mist-hi px-4 text-[16px] font-medium text-ink transition-[transform,border-color,color] duration-150 ease-out [-webkit-tap-highlight-color:transparent] hover:border-ink motion-safe:active:scale-[0.97]"
              >
                {t}
                <span className="text-[15px] font-normal tabular-nums text-soft">
                  {tagCounts[t]}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}

      <Link href="/blog" className={`${TEXT_LINK} mt-9`}>
        ← Back to all writing
      </Link>
    </div>
  )
}
