import { genPageMetadata } from 'app/seo'
import { CloseBand, Crumb, PageHead, READ, WRAP } from '@/components/ui'
import CloudScorecard from '@/components/free/CloudScorecard'
import TeardownBanner from '@/components/free/TeardownBanner'

export const metadata = genPageMetadata({
  title: 'Startup Cloud Bill & Security Scorecard',
  description:
    'A 15-point interactive scorecard for AWS, GCP and Azure accounts: catch wasted spend, open admin ports, static CI keys and untested backups in two minutes.',
})

export default function CloudScorecardPage() {
  return (
    <>
      <div className={WRAP}>
        <div className={READ}>
          <Crumb parent="Free" href="/free" here="Cloud Scorecard" />
          <PageHead
            title="Cloud bill & security scorecard."
            sub="Fifteen checks from real AWS, GCP and Azure accounts. Everything runs in your browser and gives you a prioritized Markdown fix list."
          />

          <CloudScorecard />

          <TeardownBanner
            section="cloud_scorecard"
            heading="Want a second pair of eyes on your cloud bill?"
            body="Send me your copied scorecard or a sanitized architecture summary. I record five free 10-minute Loom teardowns a month with the top three fixes I would run first."
            note={['cut 43% off', 'one real bill.']}
          />
        </div>
      </div>

      <CloseBand section="free_cloud_scorecard" />
    </>
  )
}
