import { genPageMetadata } from 'app/seo'
import { CloseBand, Crumb, PageHead, READ, WRAP } from '@/components/ui'
import TeardownForm from '@/components/free/TeardownForm'

export const metadata = genPageMetadata({
  title: 'Request a free 10-minute teardown',
  description:
    'Enter your email to claim one of five free 10-minute Loom teardowns a month for your AWS/GCP setup or Flutter app. No pitch.',
})

const WHAT_YOU_GET = [
  [
    'One 10-minute Loom video',
    'Walking through the top three things costing you money, risk, or review cycles.',
  ],
  [
    'Concrete fix order',
    'What I would fix in the next 48 hours versus what can safely wait until later.',
  ],
  [
    'No pitch',
    'Five free spots a month. All I ask is honest feedback on whether the teardown helped.',
  ],
]

export default function FreeTeardownPage() {
  return (
    <>
      <div className={WRAP}>
        <div className={READ}>
          <Crumb parent="Free" href="/free" here="Free teardown" />
          <PageHead
            title="Free 10-minute teardown."
            sub="Five spots a month. Drop your email and I will reach out within 24 hours to grab your cloud setup or Flutter app and record a short Loom with the top three fixes."
          />

          <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-[minmax(0,1fr)_280px]">
            <TeardownForm />

            <aside>
              <h2 className="text-[15px] font-semibold text-soft">What you get back</h2>
              <ul className="mt-3 border-t border-line">
                {WHAT_YOU_GET.map(([title, body]) => (
                  <li key={title} className="border-b border-line py-4">
                    <b className="font-display text-[18px] font-semibold tracking-[-0.01em] text-ink">
                      {title}
                    </b>
                    <p className="mt-1 text-[15px] text-body">{body}</p>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </div>
      </div>

      <CloseBand section="free_teardown" />
    </>
  )
}
