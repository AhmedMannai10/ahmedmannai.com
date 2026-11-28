'use client'

import { useEffect, useState } from 'react'
import siteMetadata from '@/data/siteMetadata'
import headerNavLinks from '@/data/headerNavLinks'
import BrandMark from './BrandMark'
import Link from './Link'
import NavLink from './NavLink'
import MobileNav from './MobileNav'

const Header = () => {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      data-scrolled={scrolled ? 'true' : 'false'}
      className="glass-bar sticky top-0 z-40 border-b"
    >
      <div className="mx-auto flex h-[66px] max-w-wrap items-center justify-between gap-3 px-4 sm:px-5 md:gap-4 md:px-6">
        <Link
          href="/"
          className="focus-ring inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-xl font-display text-[17px] font-semibold tracking-[-0.015em] text-ink transition-transform duration-150 ease-out [-webkit-tap-highlight-color:transparent] motion-safe:active:scale-[0.98] sm:gap-2.5"
        >
          <BrandMark
            size={30}
            className="h-7 w-7 shadow-[0_4px_12px_-4px_rgba(20,32,27,.45)] sm:h-[30px] sm:w-[30px]"
          />
          <span>{siteMetadata.headerTitle}</span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-0.5 lg:flex">
          {headerNavLinks.map((link) => (
            <NavLink
              key={link.title}
              href={link.href}
              className="focus-ring inline-flex min-h-[44px] items-center whitespace-nowrap rounded-full px-3.5 text-[15px] font-medium transition-colors duration-150 ease-out [-webkit-tap-highlight-color:transparent] active:bg-ink/[0.08]"
              idleClassName="text-body/85 hover:bg-ink/[0.045] hover:text-ink"
              activeClassName="bg-forest/[0.09] text-ink"
            >
              {link.title}
            </NavLink>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-1 sm:gap-1.5">
          <Link
            href="/book"
            className="focus-ring inline-flex min-h-[44px] items-center whitespace-nowrap rounded-full bg-forest px-3.5 text-[15px] font-medium text-cream shadow-[inset_0_1px_0_rgba(255,255,255,.1),0_1px_2px_rgba(20,32,27,.35),0_8px_16px_-10px_rgba(20,32,27,.6)] transition-[transform,background-color,color,box-shadow] duration-150 ease-out [-webkit-tap-highlight-color:transparent] hover:bg-forest-hi hover:text-cream motion-safe:active:scale-[0.97] sm:px-5"
          >
            Book a call
          </Link>
          <MobileNav />
        </div>
      </div>
    </header>
  )
}

export default Header
