import { ArrowRight, ArrowUpRight } from '@/components/Icons'
import Link from '@/components/Link'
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

export const metadata = genPageMetadata({
  title: 'Flutter + Hardware Starter Kit (USB Serial, WiFi & BLE)',
  description:
    'Open-source Flutter USB serial fork for Android 12 and 14, a single BoardLink interface for WiFi and BLE, Vendor ID hex-to-decimal table, and ESP32 troubleshooting.',
})

const VENDOR_IDS = [
  ['Espressif native USB (ESP32-S2/S3/C3)', '0x303A', '12346'],
  ['WCH CH340 / CH341', '0x1A86', '6790'],
  ['Silicon Labs CP210x', '0x10C4', '4292'],
  ['FTDI FT232R / FT2232', '0x0403', '1027'],
  ['Prolific PL2303', '0x067B', '1659'],
  ['Arduino LLC', '0x2341', '9025'],
  ['Raspberry Pi RP2040', '0x2E8A', '11914'],
]

const SYMPTOMS = [
  [
    'ESP32 sends nothing back over USB (no error)',
    'Native USB boards running TinyUSB discard output until the host asserts DTR. Call setDTR(true), wait ~1 second, and always call listen() before connect() so the native read loop actually starts.',
  ],
  [
    'Build fails with "Namespace not specified" on AGP 8+',
    'Most pub.dev USB serial plugins stopped updating in 2022. Use a fork that declares namespace in build.gradle and targets compileSdk 35+.',
  ],
  [
    'USB permission dialog crashes on Android 12 or 14',
    'PendingIntent needs FLAG_MUTABLE on API 31+, setPackage(packageName) to stay explicit on Android 14, and RECEIVER_NOT_EXPORTED on API 33+.',
  ],
  [
    'JSON replies fail jsonDecode halfway through',
    'USB, TCP sockets and BLE all deliver arbitrary byte chunks. Never parse a chunk: buffer until newline (\\n or \\r\\n) and ignore firmware debug lines.',
  ],
  [
    'BLE messages stop at exactly 20 characters',
    'BLE notification payload is MTU minus 3 bytes (23 - 3 = 20 by default). Request a larger MTU after connecting, or frame lines across packets.',
  ],
  [
    'WiFi TCP socket works in debug, fails in release APK',
    'Flutter only puts android.permission.INTERNET in the debug manifest. Add it explicitly to android/app/src/main/AndroidManifest.xml.',
  ],
]

export default function FlutterHardwarePage() {
  return (
    <>
      <div className={WRAP}>
        <div className={READ}>
          <Crumb parent="Free" href="/free" here="Flutter + Hardware Kit" />
          <PageHead
            title="Flutter + hardware starter kit."
            sub="Talk to Arduino and ESP32 boards from Flutter over USB OTG, WiFi TCP sockets, or Bluetooth LE, without hitting the six traps that burn a whole weekend."
          />

          <div className="grid grid-cols-1 gap-[18px] md:grid-cols-2">
            <article
              className={`${CARD} flex flex-col items-start p-6 transition-colors duration-150 ease-out hover:border-ink/[0.18]`}
            >
              <p className="text-[15px] font-medium text-green">Open-source fork (Android 12–14)</p>
              <h2 className="mt-1.5 font-display text-[22px] font-semibold leading-[1.2] tracking-[-0.015em] text-ink">
                usb_serial_for_android
              </h2>
              <p className="mt-2 flex-1 text-[16px] text-soft">
                Fixes AGP 8/9 namespace builds, Android 12 and 14 PendingIntent and receiver export
                flags, leaked probe connections, and a generic serial terminal example with line
                framing tests.
              </p>
              <Link
                href="https://github.com/AhmedMannai10/usb_serial_for_android"
                className={`${BTN_QUIET} group mt-5 gap-1.5`}
              >
                <span>Open on GitHub</span>
                <ArrowUpRight
                  size={14}
                  className="transition-transform duration-150 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>
            </article>

            <article
              className={`${CARD} flex flex-col items-start p-6 transition-colors duration-150 ease-out hover:border-ink/[0.18]`}
            >
              <p className="text-[15px] font-medium text-green">MIT example repo (WiFi + BLE)</p>
              <h2 className="mt-1.5 font-display text-[22px] font-semibold leading-[1.2] tracking-[-0.015em] text-ink">
                flutter_wireless_serial
              </h2>
              <p className="mt-2 flex-1 text-[16px] text-soft">
                One small BoardLink interface with WifiLink (dart:io TCP socket) and BleLink (Nordic
                UART Service via universal_ble), plus ESP32 sketches and socket tests against a fake
                board.
              </p>
              <Link
                href="https://github.com/AhmedMannai10/flutter_wireless_serial"
                className={`${BTN_QUIET} group mt-5 gap-1.5`}
              >
                <span>Open on GitHub</span>
                <ArrowUpRight
                  size={14}
                  className="transition-transform duration-150 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>
            </article>
          </div>

          <p className="mt-5 rounded-thumb border border-line bg-mist-hi px-4 py-3 text-[15px] text-soft">
            <strong className="font-semibold text-ink">Verification note:</strong> both repos pass{' '}
            <code className="font-mono text-[13.5px]">flutter analyze</code>, unit tests, and fresh
            APK builds; as noted in their READMEs, the updated Android 14 permission path and
            wireless sketches have not been re-verified on physical boards yet. Open an issue or
            email me if you test on hardware.
          </p>

          <section className="mt-12">
            <h2 className={H2}>Android device_filter.xml Vendor IDs</h2>
            <p className="mt-2 max-w-[58ch] text-soft">
              Android’s{' '}
              <code className="rounded bg-panel-sub px-1.5 py-0.5 font-mono text-[14px]">
                device_filter.xml
              </code>{' '}
              requires decimal vendor IDs, not hex. Put the decimal column in{' '}
              <code className="rounded bg-panel-sub px-1.5 py-0.5 font-mono text-[14px]">
                vendor-id=&quot;...&quot;
              </code>
              .
            </p>

            <div className="mt-5 overflow-x-auto rounded-card border border-line bg-mist-hi">
              <table className="w-full border-collapse text-left text-[15px]">
                <thead>
                  <tr className="border-b border-line bg-mist text-soft">
                    <th className="px-4 py-3 font-semibold">Board / USB bridge</th>
                    <th className="px-4 py-3 font-semibold">Hex</th>
                    <th className="px-4 py-3 font-semibold">Decimal (for XML)</th>
                  </tr>
                </thead>
                <tbody>
                  {VENDOR_IDS.map(([board, hex, dec]) => (
                    <tr key={hex} className="border-b border-line last:border-b-0">
                      <td className="px-4 py-3 text-ink">{board}</td>
                      <td className="px-4 py-3 font-mono text-[14px] text-soft">{hex}</td>
                      <td className="px-4 py-3 font-mono text-[14px] font-semibold text-green">
                        {dec}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="mt-12">
            <h2 className={H2}>5-minute ESP32 troubleshooting table</h2>
            <ul className="mt-5 border-t border-line">
              {SYMPTOMS.map(([symptom, fix]) => (
                <li key={symptom} className="border-b border-line py-5">
                  <h3 className="font-display text-[20px] font-semibold leading-[1.25] tracking-[-0.01em] text-ink">
                    {symptom}
                  </h3>
                  <p className="mt-1.5 max-w-[60ch] text-body">{fix}</p>
                </li>
              ))}
            </ul>
          </section>

          <section className={`${CARD} mt-12 p-6 md:p-8`}>
            <h2 className="font-display text-[24px] font-semibold leading-[1.2] tracking-[-0.02em] text-ink">
              Watch the step-by-step walkthrough
            </h2>
            <p className="mt-2 max-w-[56ch] text-body">
              Prefer a video? Here is the 9-minute Android USB serial tutorial covering the
              manifest, device_filter.xml, line framing, and the DTR trap.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-5">
              <Link href="https://youtu.be/oKLAJb3WQrk" className={`${BTN_QUIET} group gap-1.5`}>
                <span>Watch USB Serial Tutorial on YouTube</span>
                <ArrowUpRight
                  size={14}
                  className="transition-transform duration-150 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>
              <Link href="/blog/flutter-serial-port" className={`${TEXT_LINK} group gap-1.5`}>
                <span>Read the desktop serial-port post</span>
                <ArrowRight
                  size={14}
                  className="transition-transform duration-150 ease-out group-hover:translate-x-0.5"
                />
              </Link>
            </div>
          </section>
        </div>
      </div>

      <CloseBand section="free_flutter_hardware" />
    </>
  )
}
