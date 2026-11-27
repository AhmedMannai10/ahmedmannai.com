import siteMetadata from '@/data/siteMetadata'
import headerNavLinks from '@/data/headerNavLinks'
import BrandMark from './BrandMark'
import Link from './Link'
import NavLink from './NavLink'
import MobileNav from './MobileNav'

const Header = () => (
  <header className="glass-bar sticky top-0 z-40 border-b border-ink/[0.08]">
    <div className="mx-auto flex h-[66px] max-w-wrap items-center justify-between gap-4 px-5 md:px-6">
      <Link
        href="/"
        className="focus-ring group inline-flex min-h-[44px] items-center gap-2.5 rounded-xl font-display text-[17px] font-semibold tracking-[-0.015em] text-ink"
      >
        <BrandMark
          size={30}
          className="shadow-[0_4px_12px_-4px_rgba(20,32,27,.45)] motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:scale-[1.04]"
        />
        <span>{siteMetadata.headerTitle}</span>
      </Link>

      <nav aria-label="Main" className="hidden items-center gap-0.5 md:flex">
        {headerNavLinks.map((link) => (
          <NavLink
            key={link.title}
            href={link.href}
            className="focus-ring rounded-full px-3.5 py-2.5 text-[15px] font-medium"
            idleClassName="text-[#3F4A45] hover:bg-ink/[0.04] hover:text-ink"
            activeClassName="bg-forest/[0.08] text-ink"
          >
            {link.title}
          </NavLink>
        ))}
      </nav>

      <div className="flex items-center gap-1.5">
        <Link
          href="/book"
          className="focus-ring inline-flex min-h-[44px] items-center rounded-full bg-forest px-4 text-[15px] font-medium text-cream shadow-[inset_0_1px_0_rgba(255,255,255,.1),0_1px_2px_rgba(20,32,27,.35),0_8px_16px_-10px_rgba(20,32,27,.6)] hover:bg-forest-hi hover:text-cream active:scale-[0.97] motion-safe:transition-transform sm:px-5"
        >
          Book a call
        </Link>
        <MobileNav />
      </div>
    </div>
  </header>
)

export default Header
