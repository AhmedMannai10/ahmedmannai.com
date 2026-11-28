'use client'

import siteMetadata from '@/data/siteMetadata'
import { useEffect, useState } from 'react'

const ScrollTopAndComment = () => {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const handleWindowScroll = () => {
      if (window.scrollY > 50) setShow(true)
      else setShow(false)
    }

    window.addEventListener('scroll', handleWindowScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleWindowScroll)
  }, [])

  const handleScrollTop = () => {
    window.scrollTo({ top: 0 })
  }
  const handleScrollToComment = () => {
    document.getElementById('comment')?.scrollIntoView()
  }
  // Fades in and out instead of popping. `visibility` rides the same transition
  // so the hidden buttons are out of the tab order once the fade has finished.
  return (
    <div
      className={`fixed bottom-8 right-8 hidden flex-col gap-2 transition-[opacity,transform,visibility] ease-out md:flex ${
        show
          ? 'duration-200'
          : 'invisible translate-y-1 opacity-0 duration-150 motion-reduce:translate-y-0'
      }`}
    >
      {siteMetadata.comments?.provider && (
        <button
          type="button"
          aria-label="Scroll To Comment"
          onClick={handleScrollToComment}
          className="focus-ring rounded-full border border-line-strong bg-mist-hi p-3 text-soft shadow-[inset_0_1px_0_rgba(255,255,255,.75),0_10px_24px_-14px_rgba(18,32,26,.4)] transition-[transform,border-color,color] duration-150 ease-out [-webkit-tap-highlight-color:transparent] hover:border-ink hover:text-ink motion-safe:active:scale-[0.94]"
        >
          <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path
              fillRule="evenodd"
              d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z"
              clipRule="evenodd"
            />
          </svg>
        </button>
      )}
      <button
        type="button"
        aria-label="Scroll To Top"
        onClick={handleScrollTop}
        className="focus-ring rounded-full border border-line-strong bg-mist-hi p-3 text-soft shadow-[inset_0_1px_0_rgba(255,255,255,.75),0_10px_24px_-14px_rgba(18,32,26,.4)] transition-[transform,border-color,color] duration-150 ease-out [-webkit-tap-highlight-color:transparent] hover:border-ink hover:text-ink motion-safe:active:scale-[0.94]"
      >
        <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
          <path
            fillRule="evenodd"
            d="M3.293 9.707a1 1 0 010-1.414l6-6a1 1 0 011.414 0l6 6a1 1 0 01-1.414 1.414L11 5.414V17a1 1 0 11-2 0V5.414L4.707 9.707a1 1 0 01-1.414 0z"
            clipRule="evenodd"
          />
        </svg>
      </button>
    </div>
  )
}

export default ScrollTopAndComment
