interface BrandMarkProps {
  size?: number
  tone?: 'forest' | 'cream'
  className?: string
}

/**
 * The AM monogram from public/static/favicons/favicon.svg.
 * `tone="forest"` sits on light mist surfaces; `tone="cream"` sits on forest stages.
 */
export default function BrandMark({ size = 32, tone = 'forest', className = '' }: BrandMarkProps) {
  const bg = tone === 'forest' ? '#202E28' : '#FAF4E8'
  const fg = tone === 'forest' ? '#FAF4E8' : '#202E28'

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 512 512"
      width={size}
      height={size}
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <rect width="512" height="512" rx="128" fill={bg} />
      <path
        fill={fg}
        d="M109.80 345.76L72.81 345.76L134.55 166.24L179.70 166.24L241.45 345.76L204.18 345.76L157.67 194.80L156.04 194.80L109.80 345.76ZM213.98 310.13L104.36 310.13L104.36 284.56L213.98 284.56L213.98 310.13ZM280.07 345.76L247.70 345.76L247.70 166.24L300.20 166.24L344.81 306.32L345.35 306.32L389.14 166.24L439.19 166.24L439.19 345.76L406.82 345.76L406.82 201.06L406.28 201.06L359.50 345.76L327.13 345.76L280.62 201.06L280.07 201.06L280.07 345.76Z"
      />
    </svg>
  )
}
