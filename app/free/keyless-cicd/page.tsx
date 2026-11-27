import LeadMagnet from '@/components/LeadMagnet'
import { genPageMetadata } from 'app/seo'
import { CloseBand, Crumb, H2, PageHead, READ, WRAP } from '@/components/ui'
import CodePack, { type CodeFile } from '@/components/free/CodePack'
import TeardownBanner from '@/components/free/TeardownBanner'

export const metadata = genPageMetadata({
  title: 'No-Keys CI/CD Kit (GitHub Actions OIDC for AWS & GCP)',
  description:
    'Copy-paste Terraform and GitHub Actions YAML to deploy to AWS and GCP without long-lived static keys in GitHub Secrets.',
})

const FILES: CodeFile[] = [
  {
    filename: 'aws/oidc.tf',
    note: 'Creates the GitHub OIDC provider and two roles. The prod trust policy requires the GitHub "prod" environment, so the approval gate lives in AWS IAM, not only in YAML.',
    code: `variable "github_repo" {
  type        = string
  description = "GitHub repo in owner/name format"
}

resource "aws_iam_openid_connect_provider" "github" {
  url             = "https://token.actions.githubusercontent.com"
  client_id_list  = ["sts.amazonaws.com"]
  thumbprint_list = ["6938fd4d98bab03faadb97b34396831e3780aea1"]
}

data "aws_iam_policy_document" "github_prod_assume" {
  statement {
    effect  = "Allow"
    actions = ["sts:AssumeRoleWithWebIdentity"]
    principals {
      type        = "Federated"
      identifiers = [aws_iam_openid_connect_provider.github.arn]
    }
    condition {
      test     = "StringEquals"
      variable = "token.actions.githubusercontent.com:aud"
      values   = ["sts.amazonaws.com"]
    }
    condition {
      test     = "StringEquals"
      variable = "token.actions.githubusercontent.com:sub"
      values   = ["repo:\${var.github_repo}:environment:prod"]
    }
  }
}

resource "aws_iam_role" "github_prod" {
  name               = "github-actions-prod"
  assume_role_policy = data.aws_iam_policy_document.github_prod_assume.json
}`,
  },
  {
    filename: 'aws/deploy.yml',
    note: 'Role ARNs live in plain repo variables (not Secrets). id-token: write mints a short-lived OIDC token per job.',
    code: `name: Deploy (OIDC)

on:
  push:
    branches: [main]

permissions:
  id-token: write
  contents: read

jobs:
  deploy_prod:
    runs-on: ubuntu-latest
    environment: prod
    steps:
      - uses: actions/checkout@v4
      - uses: aws-actions/configure-aws-credentials@v4
        with:
          role-to-assume: \${{ vars.AWS_PROD_ROLE_ARN }}
          aws-region: \${{ vars.AWS_REGION }}
      - run: aws sts get-caller-identity`,
  },
  {
    filename: 'gcp/wif.tf',
    note: 'Workload Identity Federation on GCP: read-only plan service account for pull requests, apply service account locked to refs/heads/main.',
    code: `resource "google_iam_workload_identity_pool" "github" {
  project                   = var.project_id
  workload_identity_pool_id = "github-actions"
}

resource "google_iam_workload_identity_pool_provider" "github" {
  project                            = var.project_id
  workload_identity_pool_id          = google_iam_workload_identity_pool.github.workload_identity_pool_id
  workload_identity_pool_provider_id = "github-oidc"

  oidc {
    issuer_uri = "https://token.actions.githubusercontent.com"
  }

  attribute_mapping = {
    "google.subject"       = "assertion.sub"
    "attribute.repository" = "assertion.repository"
    "attribute.ref"        = "assertion.ref"
  }

  attribute_condition = "assertion.repository == '\${var.github_repo}'"
}

# Only main can impersonate the apply service account.
resource "google_service_account_iam_member" "apply_wif" {
  service_account_id = google_service_account.tf_apply.name
  role               = "roles/iam.workloadIdentityUser"
  member             = "principalSet://iam.googleapis.com/\${google_iam_workload_identity_pool.github.name}/attribute.ref/refs/heads/main"
}`,
  },
  {
    filename: 'gcp/terraform.yml',
    note: 'Pull requests authenticate as the read-only plan account; pushes to main authenticate as the apply account.',
    code: `name: Terraform (GCP WIF)

on:
  pull_request:
    paths: ["infra/**"]
  push:
    branches: [main]
    paths: ["infra/**"]

permissions:
  id-token: write
  contents: read

jobs:
  plan:
    if: github.event_name == 'pull_request'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: google-github-actions/auth@v2
        with:
          workload_identity_provider: \${{ vars.GCP_WIF_PROVIDER }}
          service_account: \${{ vars.GCP_PLAN_SA }}
      - uses: hashicorp/setup-terraform@v3
      - working-directory: infra
        run: terraform init && terraform plan -no-color`,
  },
]

export default function KeylessCicdPage() {
  return (
    <>
      <div className={WRAP}>
        <div className={READ}>
          <Crumb parent="Free" href="/free" here="No-Keys CI/CD Kit" />
          <PageHead
            title="No-keys CI/CD kit."
            sub="Stop pasting static AWS access keys and GCP service-account JSON files into GitHub Secrets. Put the deploy gate in the cloud trust policy instead."
          />

          <section className="space-y-4">
            <h2 className={H2}>Why this setup</h2>
            <ul className="max-w-[60ch] space-y-2.5 text-body">
              <li className="relative pl-5 before:absolute before:left-0 before:top-[0.65em] before:h-[6px] before:w-[6px] before:rounded-full before:bg-green before:content-['']">
                <strong className="font-semibold text-ink">Zero long-lived keys:</strong> GitHub
                mints a short-lived OIDC token per job, exchanged directly with AWS STS or GCP
                Workload Identity Federation.
              </li>
              <li className="relative pl-5 before:absolute before:left-0 before:top-[0.65em] before:h-[6px] before:w-[6px] before:rounded-full before:bg-green before:content-['']">
                <strong className="font-semibold text-ink">Gate enforced by the cloud:</strong> on
                AWS, the prod role trusts only tokens from{' '}
                <code className="rounded bg-[#E6EBE5] px-1.5 py-0.5 font-mono text-[14px]">
                  environment:prod
                </code>
                . Even if someone edits the workflow YAML on a branch, AWS refuses the token without
                a human reviewer approving the environment.
              </li>
              <li className="relative pl-5 before:absolute before:left-0 before:top-[0.65em] before:h-[6px] before:w-[6px] before:rounded-full before:bg-green before:content-['']">
                <strong className="font-semibold text-ink">Split plan from apply:</strong> on GCP,
                pull requests can only impersonate the read-only plan account. Only{' '}
                <code className="rounded bg-[#E6EBE5] px-1.5 py-0.5 font-mono text-[14px]">
                  refs/heads/main
                </code>{' '}
                can touch apply.
              </li>
            </ul>
          </section>

          <section className="mt-10">
            <CodePack files={FILES} packId="keyless_cicd" />
          </section>

          <LeadMagnet
            label="Free zip bundle"
            title="Download the full AWS + GCP No-Keys CI/CD Kit"
            blurb="Complete Terraform roots for AWS OIDC and GCP Workload Identity Federation, both GitHub Actions workflows, and a short README."
            bullets={[
              'aws/oidc.tf + aws/deploy.yml (separate CI and reviewer-gated prod roles)',
              'gcp/wif.tf + gcp/terraform.yml (read-only plan SA on PRs, main-only apply SA)',
              'README.md with exact GitHub repo variable names',
            ]}
            fileUrl="/static/free/keyless-cicd-kit.zip"
            fileMeta="ZIP, 3 KB"
            buttonLabel="Get the kit"
            downloadLabel="Download the No-Keys CI/CD kit"
            helpNote="Hit a trust-policy error? Reply to the email and I will help you debug it for free."
            section="free_keyless_cicd"
          />

          <TeardownBanner
            section="free_keyless_cicd"
            heading="Still have static keys and manual deploys?"
            body="Send me your current deploy setup or Terraform layout. I do five free 10-minute Loom teardowns a month showing the safest order to lock it down without downtime."
          />
        </div>
      </div>

      <CloseBand section="free_keyless_cicd" />
    </>
  )
}
