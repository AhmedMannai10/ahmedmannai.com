'use client'

import { Dialog, Transition } from '@headlessui/react'
import { Fragment, useState } from 'react'
import posthog from '../lib/posthog-browser'
import BrandMark from './BrandMark'
import Link from './Link'
import NavLink from './NavLink'
import headerNavLinks from '@/data/headerNavLinks'

const MobileNav = () => {
  const [navShow, setNavShow] = useState(false)

  const onToggleNav = () => {
    setNavShow((status) => {
      const nextStatus = !status
      document.body.style.overflow = status ? 'auto' : 'hidden'
      posthog.capture('mobile_nav_toggled', { nav_state: nextStatus ? 'opened' : 'closed' })
      return nextStatus
    })
  }

  return (
    <>
      <button
        aria-label="Toggle Menu"
        onClick={onToggleNav}
        className="focus-ring flex h-11 w-11 items-center justify-center rounded-full text-ink md:hidden"
      >
        <svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <rect x="3" y="4" width="14" height="1.5" rx="0.75" />
          <rect x="3" y="9.25" width="14" height="1.5" rx="0.75" />
          <rect x="3" y="14.5" width="14" height="1.5" rx="0.75" />
        </svg>
      </button>

      <Transition appear show={navShow} as={Fragment}>
        <Dialog as="div" className="relative z-50 md:hidden" onClose={onToggleNav}>
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-200"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-out duration-150"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <Dialog.Panel className="fixed inset-0 flex flex-col bg-mist">
              <div className="flex h-[66px] items-center justify-between border-b border-ink/[0.08] px-5">
                <span className="inline-flex items-center gap-2.5 font-display text-[17px] font-semibold text-ink">
                  <BrandMark size={28} />
                  Ahmed Mannai
                </span>
                <button
                  onClick={onToggleNav}
                  aria-label="Close menu"
                  className="focus-ring flex h-11 w-11 items-center justify-center rounded-full text-ink"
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

              <nav className="flex flex-1 flex-col px-5 pt-2">
                {headerNavLinks.map((link) => (
                  <NavLink
                    key={link.title}
                    href={link.href}
                    onClick={onToggleNav}
                    className="focus-ring flex min-h-[60px] items-center justify-between border-b border-line font-display text-2xl font-semibold tracking-[-0.01em] text-ink"
                    activeClassName="text-green"
                  >
                    {link.title}
                    <span aria-hidden="true" className="text-base text-faint">
                      →
                    </span>
                  </NavLink>
                ))}

                <div className="mt-8 flex flex-col gap-3">
                  <Link
                    href="/book"
                    onClick={onToggleNav}
                    className="focus-ring inline-flex min-h-[48px] items-center justify-center rounded-full bg-forest px-6 text-[17px] font-medium text-cream"
                  >
                    Book a 20-minute intro call
                  </Link>
                  <Link
                    href="/free/teardown"
                    onClick={onToggleNav}
                    className="focus-ring inline-flex min-h-[48px] items-center justify-center rounded-full border border-line-strong bg-mist-hi px-6 text-[16px] font-semibold text-green"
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
