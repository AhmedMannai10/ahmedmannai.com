import Link from './Link'
import siteMetadata from '@/data/siteMetadata'

const SOCIALS = [
  { label: 'YouTube', href: siteMetadata.youtube },
  { label: 'X', href: siteMetadata.x },
  { label: 'LinkedIn', href: siteMetadata.linkedin },
  { label: 'GitHub', href: siteMetadata.github },
].filter((s) => s.href)

export default function Footer() {
  return (
    <footer className="pb-12 pt-9">
      <div className="mx-auto flex max-w-wrap flex-wrap items-center justify-between gap-4 px-5 text-[15px] text-soft md:px-6">
        <span>
          © {new Date().getFullYear()} {siteMetadata.author}
        </span>
        <nav aria-label="Elsewhere" className="flex flex-wrap gap-1">
          {SOCIALS.map((social) => (
            <Link
              key={social.label}
              href={social.href}
              className="focus-ring rounded-lg px-2.5 py-3 hover:text-ink"
            >
              {social.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  )
}
