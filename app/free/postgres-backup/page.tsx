import LeadMagnet from '@/components/LeadMagnet'
import { genPageMetadata } from 'app/seo'
import { CloseBand, Crumb, H2, PageHead, READ, WRAP } from '@/components/ui'
import CodePack, { type CodeFile } from '@/components/free/CodePack'
import TeardownBanner from '@/components/free/TeardownBanner'

export const metadata = genPageMetadata({
  title: "45-Line Postgres Backup + Dead-Man's Switch Kit",
  description:
    'A minimal cron container that runs pg_dump, verifies gzip integrity, uploads to S3-compatible storage, and pings a heartbeat URL only when every step succeeds.',
})

const FILES: CodeFile[] = [
  {
    filename: 'backup.sh',
    note: 'Runs pg_dump, checks non-empty gzip integrity, uploads to S3, then pings your heartbeat URL. If the job never starts or dies midway, silence is the alarm.',
    code: `#!/usr/bin/env bash
set -euo pipefail

: "\${DATABASE_URL:?DATABASE_URL is required}"
: "\${BACKUP_BUCKET:?BACKUP_BUCKET is required}"
: "\${HEALTHCHECK_URL:?HEALTHCHECK_URL is required}"

STAMP="$(date -u +%Y-%m-%dT%H%M%SZ)"
TMP_FILE="/tmp/pg-\${STAMP}.sql.gz"

cleanup() { rm -f "$TMP_FILE"; }
trap cleanup EXIT

curl -fsS -m 10 --retry 3 "\${HEALTHCHECK_URL}/start" >/dev/null || true

# 1. Dump and compress
pg_dump "$DATABASE_URL" --no-owner --no-privileges --format=plain | gzip -9 > "$TMP_FILE"

# 2. Verify non-empty and valid gzip stream
[ -s "$TMP_FILE" ] || { echo "ERROR: empty backup" >&2; exit 1; }
gzip -t "$TMP_FILE"

BYTES="$(wc -c < "$TMP_FILE" | tr -d ' ')"
[ "$BYTES" -ge 256 ] || { echo "ERROR: backup too small (\${BYTES} bytes)" >&2; exit 1; }

# 3. Upload to object storage
DEST="\${BACKUP_BUCKET%/}/pg-\${STAMP}.sql.gz"
aws s3 cp "$TMP_FILE" "$DEST" --only-show-errors

# 4. Ping dead-man's switch ONLY after every step succeeded
curl -fsS -m 10 --retry 3 "$HEALTHCHECK_URL" >/dev/null
echo "OK: uploaded \${DEST} (\${BYTES} bytes)"`,
  },
  {
    filename: 'Dockerfile',
    note: 'Match the postgres major version to your production database so pg_dump never mismatches the server.',
    code: `FROM postgres:16-alpine

RUN apk add --no-cache bash curl aws-cli

COPY backup.sh /usr/local/bin/backup.sh
RUN chmod +x /usr/local/bin/backup.sh

ENTRYPOINT ["/usr/local/bin/backup.sh"]`,
  },
  {
    filename: 'RESTORE-DRILL.md',
    note: 'Run this once a quarter against a throwaway container. Takes 15 minutes and proves your backups actually restore.',
    code: `# Quarterly Restore Drill (15 minutes)

1. List the latest dumps:
   aws s3 ls "$BACKUP_BUCKET/" | tail -n 5

2. Download the newest archive:
   aws s3 cp "$BACKUP_BUCKET/<latest>.sql.gz" /tmp/drill.sql.gz

3. Start an empty Postgres matching your prod major version:
   docker run --rm --name pg-drill -e POSTGRES_PASSWORD=drill -p 55432:5432 -d postgres:16-alpine

4. Restore with ON_ERROR_STOP so any SQL failure halts immediately:
   gunzip -c /tmp/drill.sql.gz | psql "postgresql://postgres:drill@localhost:55432/postgres" -v ON_ERROR_STOP=1

5. Verify key tables and row counts:
   psql "postgresql://postgres:drill@localhost:55432/postgres" -c "\\dt+"

6. Clean up:
   docker rm -f pg-drill && rm -f /tmp/drill.sql.gz`,
  },
]

export default function PostgresBackupPage() {
  return (
    <>
      <div className={WRAP}>
        <div className={READ}>
          <Crumb parent="Free" href="/free" here="Postgres Backup Kit" />
          <PageHead
            title="45-line Postgres backup."
            sub="A backup you have never restored is a hope. Dump, verify the archive, upload, and ping a dead-man's switch so silence wakes you up."
          />

          <section className="space-y-4">
            <h2 className={H2}>Two details people miss</h2>
            <ul className="max-w-[60ch] space-y-2.5 text-body">
              <li className="relative pl-5 before:absolute before:left-0 before:top-[0.65em] before:h-[6px] before:w-[6px] before:rounded-full before:bg-green before:content-['']">
                <strong className="font-semibold text-ink">Alert on silence, not on error:</strong>{' '}
                an email sent inside a catch block never fires when cron dies, the container fails
                to pull, or an IAM policy breaks. A heartbeat monitor (Healthchecks.io, Better
                Stack) pages you whenever a ping does not arrive on schedule.
              </li>
              <li className="relative pl-5 before:absolute before:left-0 before:top-[0.65em] before:h-[6px] before:w-[6px] before:rounded-full before:bg-green before:content-['']">
                <strong className="font-semibold text-ink">Encryption note:</strong> this script
                does not run client-side encryption by default. Enable bucket-level encryption
                (SSE-S3 or SSE-KMS) on your backup bucket, or pipe through{' '}
                <code className="rounded bg-[#E6EBE5] px-1.5 py-0.5 font-mono text-[14px]">
                  age
                </code>{' '}
                if you want separate client-side keys.
              </li>
            </ul>
          </section>

          <section className="mt-10">
            <CodePack files={FILES} packId="postgres_backup" />
          </section>

          <LeadMagnet
            label="Free zip bundle"
            title="Download the Postgres Backup + Restore Drill Kit"
            blurb="Drop into AWS ECS Scheduled Tasks, GCP Cloud Run Jobs, Fly.io Machines, or a plain VPS cron."
            bullets={[
              'backup.sh (pg_dump, gzip integrity verify, upload, dead-man’s switch ping)',
              'Dockerfile (Alpine Postgres 16 + aws-cli)',
              'RESTORE-DRILL.md (15-minute quarterly restore checklist)',
            ]}
            fileUrl="/static/free/postgres-backup-kit.zip"
            fileMeta="ZIP, 2 KB"
            buttonLabel="Get the kit"
            downloadLabel="Download the Postgres backup kit"
            helpNote="Need help wiring this into Cloud Run Jobs, ECS, or a VPS? Reply to the email and I will help for free."
            section="free_postgres_backup"
          />

          <TeardownBanner section="free_postgres_backup" />
        </div>
      </div>

      <CloseBand section="free_postgres_backup" />
    </>
  )
}
