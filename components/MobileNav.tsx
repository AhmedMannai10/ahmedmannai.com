'use client'

import { Dialog, Transition } from '@headlessui/react'
import { Fragment, useEffect, useState } from 'react'
import posthog from '../lib/posthog-browser'
import BrandMark from './BrandMark'
import { ArrowRight } from './Icons'
import Link from './Link'
import NavLink from './NavLink'
import headerNavLinks from '@/data/headerNavLinks'
import siteMetadata from '@/data/siteMetadata'

const MobileNav = () => {
  const [navShow, setNavShow] = useState(false)

  useEffect(() => {
    if (!navShow) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [navShow])

  const setOpen = (next: boolean) => {
    setNavShow(next)
    posthog.capture('mobile_nav_toggled', { nav_state: next ? 'opened' : 'closed' })
  }

  return (
    <>
      <button
        type="button"
        aria-label="Open menu"
        aria-expanded={navShow}
        onClick={() => setOpen(true)}
        className="focus-ring flex h-11 w-11 items-center justify-center rounded-full text-ink transition-[transform,background-color] duration-150 ease-out [-webkit-tap-highlight-color:transparent] hover:bg-ink/[0.045] active:bg-ink/[0.08] motion-safe:active:scale-[0.94] lg:hidden"
      >
        <svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <rect x="3" y="4.5" width="14" height="1.5" rx="0.75" />
          <rect x="3" y="9.25" width="14" height="1.5" rx="0.75" />
          <rect x="3" y="14" width="14" height="1.5" rx="0.75" />
        </svg>
      </button>

      <Transition appear show={navShow} as={Fragment}>
        <Dialog as="div" className="relative z-50 lg:hidden" onClose={() => setOpen(false)}>
          <Transition.Child
            as={Fragment}
            enter="transition-[opacity,transform] ease-out duration-200"
            enterFrom="opacity-0 motion-safe:-translate-y-2"
            enterTo="opacity-100 translate-y-0"
            leave="transition-[opacity,transform] ease-out duration-150"
            leaveFrom="opacity-100 translate-y-0"
            leaveTo="opacity-0 motion-safe:-translate-y-1.5"
          >
            <Dialog.Panel className="fixed inset-0 flex flex-col bg-mist">
              <div className="flex h-[66px] items-center justify-between border-b border-ink/[0.08] px-4 sm:px-5">
                <span className="inline-flex items-center gap-2 font-display text-[17px] font-semibold tracking-[-0.015em] text-ink">
                  <BrandMark size={28} className="shadow-[0_4px_12px_-4px_rgba(20,32,27,.45)]" />
                  {siteMetadata.headerTitle}
                </span>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className="focus-ring flex h-11 w-11 items-center justify-center rounded-full text-ink transition-[transform,background-color] duration-150 ease-out [-webkit-tap-highlight-color:transparent] hover:bg-ink/[0.045] active:bg-ink/[0.08] motion-safe:active:scale-[0.94]"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M4.6 3.5 10 8.9l5.4-5.4 1.1 1.1L11.1 10l5.4 5.4-1.1 1.1L10 11.1l-5.4 5.4-1.1-1.1L8.9 10 3.5 4.6z" />
                  </svg>
                </button>
              </div>

              <nav aria-label="Mobile" className="flex flex-1 flex-col overflow-y-auto px-5 pt-2">
                {headerNavLinks.map((link) => (
                  <NavLink
                    key={link.title}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="focus-ring flex min-h-[60px] items-center justify-between border-b border-line font-display text-2xl font-semibold tracking-[-0.01em] text-ink transition-colors duration-150 ease-out [-webkit-tap-highlight-color:transparent] active:text-green"
                    activeClassName="text-green"
                  >
                    {link.title}
                    <ArrowRight size={17} className="text-faint" />
                  </NavLink>
                ))}

                <div className="mt-8 flex flex-col gap-3 pb-8">
                  <Link
                    href="/book"
                    onClick={() => setOpen(false)}
                    className="focus-ring inline-flex min-h-[48px] items-center justify-center rounded-full bg-forest px-6 text-[17px] font-medium text-cream shadow-[inset_0_1px_0_rgba(255,255,255,.1),0_1px_2px_rgba(20,32,27,.4),0_12px_22px_-12px_rgba(20,32,27,.6)] transition-[transform,background-color] duration-150 ease-out [-webkit-tap-highlight-color:transparent] hover:bg-forest-hi motion-safe:active:scale-[0.97]"
                  >
                    Book a 20-minute intro call
                  </Link>
                  <Link
                    href="/free/teardown"
                    onClick={() => setOpen(false)}
                    className="focus-ring inline-flex min-h-[48px] items-center justify-center rounded-full border border-line-strong bg-mist-hi px-6 text-[16px] font-semibold text-green transition-[transform,border-color,color] duration-150 ease-out [-webkit-tap-highlight-color:transparent] hover:border-ink hover:text-green-hover motion-safe:active:scale-[0.97]"
                  >
                    Claim a free 10-min teardown
                  </Link>
                </div>
              </nav>
            </Dialog.Panel>
          </Transition.Child>
        </Dialog>
      </Transition>
    </>
  )
}

export default MobileNav
