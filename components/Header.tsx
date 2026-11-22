import siteMetadata from '@/data/siteMetadata'
import headerNavLinks from '@/data/headerNavLinks'
import Link from './Link'
import NavLink from './NavLink'
import MobileNav from './MobileNav'

const Header = () => (
  <header className="glass-bar sticky top-0 z-40 border-b border-ink/[0.07]">
    <div className="mx-auto flex h-[60px] max-w-wrap items-center justify-between gap-6 px-5 md:px-6">
      <Link
        href="/"
        className="focus-ring inline-flex min-h-[44px] items-center font-display text-[17px] font-semibold text-ink"
      >
        {siteMetadata.headerTitle}
      </Link>

      <nav aria-label="Main" className="hidden gap-1 md:flex">
        {headerNavLinks.map((link) => (
          <NavLink
            key={link.title}
            href={link.href}
            className="focus-ring rounded-lg px-3 py-3 text-[15px]"
            idleClassName="text-[#3F4A45] hover:text-ink"
            activeClassName="text-ink"
          >
            {link.title}
          </NavLink>
        ))}
      </nav>

      <div className="flex items-center gap-1">
        <Link
          href="/book"
          className="focus-ring inline-flex min-h-[44px] items-center rounded-full border border-line-strong bg-mist-hi px-4 text-[15px] font-semibold text-ink hover:border-ink active:scale-[0.97] motion-safe:transition-transform"
        >
          Book a call
        </Link>
        <MobileNav />
      </div>
    </div>
  </header>
)

export default Header
