'use client'

import { useEffect, useRef, useState } from 'react'
import posthog from '../../lib/posthog-browser'

export type CodeFile = {
  filename: string
  language?: string
  note?: string
  code: string
}

export default function CodePack({ files, packId }: { files: CodeFile[]; packId: string }) {
  const [active, setActive] = useState(0)
  const [copied, setCopied] = useState(false)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const current = files[active]

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(current.code)
      setCopied(true)
      posthog.capture('free_code_copied', { pack: packId, file: current.filename })
      if (timerRef.current) clearTimeout(timerRef.current)
      timerRef.current = setTimeout(() => setCopied(false), 1800)
    } catch {
      // Clipboard blocked in some embedded contexts
    }
  }

  return (
    <div className="overflow-hidden rounded-card border border-ink/[0.08] bg-mist-hi shadow-[inset_0_1px_0_rgba(255,255,255,.75),0_1px_2px_rgba(18,32,26,.04),0_14px_30px_-22px_rgba(18,32,26,.18)]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-mist px-4 py-2.5">
        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Files in this kit">
          {files.map((f, idx) => {
            const isSelected = idx === active
            return (
              <button
                key={f.filename}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setActive(idx)
                  setCopied(false)
                }}
                className={`focus-ring min-h-[44px] rounded-full px-3.5 text-[14px] font-medium transition-colors duration-150 ease-out [-webkit-tap-highlight-color:transparent] sm:text-[15px] ${
                  isSelected
                    ? 'bg-forest text-cream'
                    : 'text-soft hover:bg-mist-hi hover:text-ink active:bg-ink/[0.06]'
                }`}
              >
                {f.filename}
              </button>
            )
          })}
        </div>
        <button
          type="button"
          onClick={copy}
          className="focus-ring inline-flex min-h-[44px] items-center rounded-full border border-line-strong bg-mist-hi px-4 text-[14px] font-semibold text-green transition-[transform,border-color,color,background-color] duration-150 ease-out [-webkit-tap-highlight-color:transparent] hover:border-ink hover:text-green-hover motion-safe:active:scale-[0.97] sm:text-[15px]"
        >
          {copied ? 'Copied' : 'Copy file'}
        </button>
      </div>

      {current.note && (
        <p className="border-b border-line bg-mist-hi px-5 py-3 text-[15px] text-soft">
          {current.note}
        </p>
      )}

      <div className="overflow-x-auto bg-panel-sub p-5">
        <pre className="m-0 font-mono text-[13.5px] leading-[1.6] text-ink">
          <code>{current.code}</code>
        </pre>
      </div>
    </div>
  )
}
