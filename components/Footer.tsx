import BrandMark from './BrandMark'
import { ArrowUpRight } from './Icons'
import Link from './Link'
import siteMetadata from '@/data/siteMetadata'

const EXPLORE = [
  { label: 'Services', href: '/#services' },
  { label: 'All work', href: '/apps' },
  { label: 'Free tools & kits', href: '/free' },
  { label: 'Free 10-min teardown', href: '/free/teardown' },
  { label: 'Sunday videos', href: '/videos' },
  { label: 'Writing', href: '/blog' },
  { label: 'About', href: '/about' },
]

const PRODUCTS = [
  { label: 'SkillScan case study', href: '/apps/skillscan' },
  { label: 'TanBase ($79)', href: 'https://www.tanfust.com/store/boilerplates/tanbase-mobile' },
  { label: 'Tannya', href: 'https://tannya.app' },
  { label: 'Cloud security scorecard', href: '/free/cloud-scorecard' },
  { label: 'App Store checklist', href: '/free/app-store-checklist' },
  { label: 'Book a 20-min call', href: '/book' },
]

const SOCIALS = [
  { label: 'YouTube', href: siteMetadata.youtube },
  { label: 'X', href: siteMetadata.x },
  { label: 'LinkedIn', href: siteMetadata.linkedin },
  { label: 'GitHub', href: siteMetadata.github },
  { label: 'Email', href: `mailto:${siteMetadata.email}` },
].filter((s) => s.href)

export default function Footer() {
  return (
    <footer className="border-t border-line bg-mist-hi/70 pb-12 pt-14 md:pt-16">
      <div className="mx-auto max-w-wrap px-5 md:px-6">
        <div className="grid grid-cols-1 gap-10 pb-12 md:grid-cols-[minmax(0,1.4fr)_repeat(3,minmax(0,1fr))] md:gap-8">
          {/* Brand anchor */}
          <div>
            <Link
              href="/"
              className="focus-ring inline-flex min-h-[44px] items-center gap-3 rounded-xl font-display text-[19px] font-semibold tracking-[-0.015em] text-ink transition-transform duration-150 ease-out [-webkit-tap-highlight-color:transparent] motion-safe:active:scale-[0.98]"
            >
              <BrandMark size={34} className="shadow-[0_4px_12px_-4px_rgba(20,32,27,.45)]" />
              <span>{siteMetadata.author}</span>
            </Link>
            <p className="mt-3 max-w-[28ch] text-[15px] leading-[1.5] text-soft">
              Apps that ship. Cloud that holds. New video every Sunday.
            </p>
            <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-line-strong bg-mist px-3.5 py-1.5 text-[14px] font-medium text-ink shadow-[inset_0_1px_0_rgba(255,255,255,.7)]">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-status-live" />
              Building Tannya · 5 free teardowns/mo
            </p>
          </div>

          {/* Explore */}
          <div>
            <h2 className="text-[15px] font-semibold text-ink">Explore</h2>
            <ul className="mt-2 space-y-0.5">
              {EXPLORE.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="focus-ring inline-flex min-h-[44px] items-center text-[15px] text-soft transition-colors duration-150 ease-out hover:text-green"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products & Tools */}
          <div>
            <h2 className="text-[15px] font-semibold text-ink">Products &amp; tools</h2>
            <ul className="mt-2 space-y-0.5">
              {PRODUCTS.map((item) => {
                const isExternal = item.href.startsWith('http')
                return (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="focus-ring inline-flex min-h-[44px] items-center gap-1 text-[15px] text-soft transition-colors duration-150 ease-out hover:text-green"
                    >
                      <span>{item.label}</span>
                      {isExternal && <ArrowUpRight size={13} className="text-faint" />}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>

          {/* Elsewhere */}
          <div>
            <h2 className="text-[15px] font-semibold text-ink">Elsewhere</h2>
            <ul className="mt-2 space-y-0.5">
              {SOCIALS.map((social) => {
                const isExternal = Boolean(social.href?.startsWith('http'))
                return (
                  <li key={social.label}>
                    <Link
                      href={social.href}
                      className="focus-ring inline-flex min-h-[44px] items-center gap-1 text-[15px] text-soft transition-colors duration-150 ease-out hover:text-green"
                    >
                      <span>{social.label}</span>
                      {isExternal && <ArrowUpRight size={13} className="text-faint" />}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-7 text-[15px] text-soft">
          <span>
            © {new Date().getFullYear()} {siteMetadata.author}
          </span>
          <span>Real statuses. Real numbers. No fluff.</span>
        </div>
      </div>
    </footer>
  )
}
