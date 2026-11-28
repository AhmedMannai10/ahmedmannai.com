import { ArrowRight } from '@/components/Icons'
import Link from '@/components/Link'
import { BTN_PRIMARY, TEXT_LINK, WRAP } from '@/components/ui'

export default function NotFound() {
  return (
    <div className={`${WRAP} py-24 text-center md:py-36`}>
      <h1 className="mx-auto max-w-[14ch] font-display text-[40px] font-semibold leading-[1.04] tracking-[-0.03em] text-ink md:text-[64px]">
        This page doesn&rsquo;t exist.
      </h1>
      <p className="mx-auto mt-4 max-w-[40ch] text-[19px] text-soft">
        The link is old or mistyped. Everything I&rsquo;ve built is one click away.
      </p>
      <div className="mt-8 flex flex-col items-center gap-2.5 sm:flex-row sm:justify-center sm:gap-6">
        <Link href="/" className={BTN_PRIMARY}>
          Go to the homepage
        </Link>
        <Link href="/apps" className={`${TEXT_LINK} group gap-1.5`}>
          <span>See the work</span>
          <ArrowRight
            size={14}
            className="transition-transform duration-150 ease-out group-hover:translate-x-0.5"
          />
        </Link>
      </div>
    </div>
  )
}
