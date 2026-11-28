import { ArrowUpRight } from '@/components/Icons'
import Link from '@/components/Link'
import LeadMagnet from '@/components/LeadMagnet'
import { genPageMetadata } from 'app/seo'
import {
  BTN_QUIET,
  CARD,
  CloseBand,
  Crumb,
  H2,
  PageHead,
  READ,
  TEXT_LINK,
  WRAP,
} from '@/components/ui'
import AppStoreChecklist from '@/components/free/AppStoreChecklist'
import CodePack, { type CodeFile } from '@/components/free/CodePack'

export const metadata = genPageMetadata({
  title: 'Flutter App Store Pre-Submission Checklist',
  description:
    'Interactive pre-submission checklist, Apple Resolution Center reply templates, release preflight script, and the 375x667 iPad overflow test for Flutter apps.',
})

const FIT_FILES: CodeFile[] = [
  {
    filename: 'test/helpers/fit.dart',
    note: 'Pump every non-list screen at Apple’s fixed 375x667 iPad compatibility window with your real bundled font loaded. Fails CI on any RenderFlex overflow.',
    code: `import 'dart:io';
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';

class FitGeometry {
  const FitGeometry(this.label, this.size, this.padding, {this.textScale = 1});

  final String label;
  final Size size;
  final FakeViewPadding padding;
  final double textScale;

  static const iPadCompat = FitGeometry(
    'iPad compat 375x667',
    Size(375, 667),
    FakeViewPadding(top: 20, bottom: 25),
  );

  static const smallAndroid = FitGeometry(
    'small Android 360x640',
    Size(360, 640),
    FakeViewPadding(top: 24, bottom: 48),
  );

  static const iPadCompatLarge = FitGeometry(
    'iPad compat 375x667 @1.3x',
    Size(375, 667),
    FakeViewPadding(top: 20, bottom: 25),
    textScale: 1.3,
  );
}

void fitView(WidgetTester tester, FitGeometry g) {
  tester.view.physicalSize = g.size;
  tester.view.devicePixelRatio = 1;
  tester.view.padding = g.padding;
  tester.view.viewPadding = g.padding;
  tester.platformDispatcher.textScaleFactorTestValue = g.textScale;
  addTearDown(tester.view.reset);
  addTearDown(tester.platformDispatcher.clearTextScaleFactorTestValue);
}

Future<void> loadBundledFont(String family, List<String> assetPaths) async {
  final loader = FontLoader(family);
  for (final path in assetPaths) {
    final bytes = File(path).readAsBytesSync();
    loader.addFont(Future.value(ByteData.view(bytes.buffer)));
  }
  await loader.load();
}`,
  },
  {
    filename: 'scripts/preflight.sh (excerpt)',
    note: 'A preflight that goes green because it could not look is worse than none. Missing files report ---- instead of PASS.',
    code: `#!/usr/bin/env bash
set -uo pipefail

# Check 1: Placeholder copy never reaches App Review
if grep -rqE 'PLACEHOLDER|REPLACE_ME|YOUR_API_KEY' lib/ 2>/dev/null; then
  echo "FAIL  placeholder strings found in lib/"
  exit 1
fi

# Check 2: Firebase plist is on disk AND registered inside the Xcode target
if [ -f ios/Runner/GoogleService-Info.plist ]; then
  grep -q "GoogleService-Info.plist" ios/Runner.xcodeproj/project.pbxproj \\
    || { echo "FAIL  GoogleService-Info.plist is missing from project.pbxproj"; exit 1; }
fi

# Check 3: Compiled Dart snapshot carries no placeholder credentials
if [ -n "\${1:-}" ] && [ -f "$1" ]; then
  found=$(strings "$1" | LC_ALL=C grep -oE 'YOUR_[A-Z_]{3,}|PLACEHOLDER|REPLACE_ME' | sort -u)
  [ -z "$found" ] || { echo "FAIL  binary contains: $found"; exit 1; }
fi`,
  },
]

export default function AppStoreChecklistPage() {
  return (
    <>
      <div className={WRAP}>
        <div className={READ}>
          <Crumb parent="Free" href="/free" here="App Store Checklist" />
          <PageHead
            title="Flutter App Store checklist."
            sub="Every rule below came from a real rejection or a launch-week catch. Check each item off before you press Submit, and copy the reply template if Apple flags you."
          >
            <p className="mt-4 text-[16px] text-soft">
              Want the full breakdown behind these rules?{' '}
              <Link href="/blog/flutter-app-store-rejections" className={`${TEXT_LINK} min-h-0`}>
                Read the 3,300-word guide
              </Link>
              .
            </p>
          </PageHead>

          <AppStoreChecklist />

          <section className="mt-14">
            <h2 className={H2}>Drop-in iPad fit test and preflight script</h2>
            <p className="mt-2.5 max-w-[58ch] text-body">
              Setting your iOS target to iPhone-only removes iPad screenshots, not the iPad review.
              Apple still runs your app in a fixed 375x667 window where a 2.4pt overflow paints two
              labels over each other with no yellow bar in release builds.
            </p>
            <div className="mt-6">
              <CodePack files={FIT_FILES} packId="flutter_preflight" />
            </div>
          </section>

          <LeadMagnet
            label="Free zip bundle"
            title="Download the Flutter Preflight & Rejection Reply Kit"
            blurb="Includes the full fit_contract_helper.dart, the runnable preflight.sh script, and all seven Apple Resolution Center reply templates in Markdown."
            bullets={[
              'fit_contract_helper.dart (375x667 iPad compat, 360x640 Android, 1.3x text scale)',
              'preflight.sh (source + compiled binary checks with PASS / WARN / FAIL / ----)',
              'REJECTION-REPLIES.md (factual reply templates for 2.1, 2.1(b), 2.3.2, 3.1.2(c), 4 and 5.1.1(v))',
            ]}
            fileUrl="/static/free/flutter-preflight-kit.zip"
            fileMeta="ZIP, 5 KB"
            buttonLabel="Get the kit"
            downloadLabel="Download the Flutter preflight kit"
            helpNote="Stuck on a rejection? Reply to the email with Apple’s message and I will help you answer it for free."
            section="free_app_store_checklist"
          />

          <section className={`${CARD} mt-12 p-6 md:p-8`}>
            <p className="text-[15px] font-medium text-green">Want the boring 80% already wired?</p>
            <h2 className="mt-1.5 font-display text-[24px] font-semibold leading-[1.2] tracking-[-0.02em] text-ink md:text-[28px]">
              All of this ships inside TanBase.
            </h2>
            <p className="mt-2 max-w-[54ch] text-body">
              Auth, in-app account deletion, RevenueCat with server-side Supabase RLS, push with an
              in-app inbox, RTL tests, and the full fit-contract suite running on a fresh clone with
              zero keys.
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

      <CloseBand section="free_app_store_checklist" />
    </>
  )
}
