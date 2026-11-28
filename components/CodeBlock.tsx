'use client'

import { ReactNode, useEffect, useRef, useState } from 'react'

export default function CodeBlock({ children }: { children?: ReactNode }) {
  const preRef = useRef<HTMLPreElement>(null)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [])

  const onCopy = async () => {
    const text = preRef.current?.textContent ?? ''
    if (!text) return
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      if (timerRef.current) clearTimeout(timerRef.current)
      timerRef.current = setTimeout(() => setCopied(false), 1800)
    } catch {
      // Clipboard blocked in embedded contexts
    }
  }

  return (
    <div className="group relative my-6">
      <button
        type="button"
        aria-label={copied ? 'Copied code' : 'Copy code'}
        onClick={onCopy}
        className="focus-ring absolute right-3 top-3 z-10 inline-flex min-h-[34px] items-center rounded-full border border-line-strong bg-mist-hi/95 px-3 text-[13px] font-semibold text-green opacity-100 shadow-[0_1px_2px_rgba(18,32,26,.06)] backdrop-blur-sm transition-[opacity,transform,border-color,color] duration-150 ease-out [-webkit-tap-highlight-color:transparent] hover:border-ink hover:text-green-hover motion-safe:active:scale-[0.96] md:opacity-0 md:focus-visible:opacity-100 md:group-hover:opacity-100"
      >
        {copied ? 'Copied' : 'Copy'}
      </button>
      <pre ref={preRef} className="!my-0 overflow-x-auto">
        {children}
      </pre>
    </div>
  )
}
