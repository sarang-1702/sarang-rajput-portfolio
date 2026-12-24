'use client'

import { useEffect, useRef, useState } from 'react'
import { Check, Copy } from 'lucide-react'

type CopyState = 'idle' | 'copied' | 'error'

export function CopyEmail({ email }: { email: string }) {
  const [state, setState] = useState<CopyState>('idle')
  const timer = useRef<number | null>(null)

  useEffect(
    () => () => {
      if (timer.current) window.clearTimeout(timer.current)
    },
    [],
  )

  const copy = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(email)
      } else {
        const textarea = document.createElement('textarea')
        textarea.value = email
        textarea.setAttribute('readonly', '')
        textarea.style.position = 'fixed'
        textarea.style.opacity = '0'
        document.body.appendChild(textarea)
        textarea.select()
        const succeeded = document.execCommand('copy')
        document.body.removeChild(textarea)
        if (!succeeded) throw new Error('Copy failed')
      }
      setState('copied')
    } catch {
      setState('error')
    }

    if (timer.current) window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setState('idle'), 2400)
  }

  return (
    <div className="flex shrink-0 items-center gap-3">
      <button
        type="button"
        onClick={copy}
        className="inline-flex items-center gap-2 border border-[var(--world-line)] px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--text-primary)] transition-colors duration-200 hover:border-[var(--world-accent-2)] hover:text-[var(--world-accent-2)]"
        aria-label={`Copy email address ${email}`}
      >
        {state === 'copied' ? (
          <Check className="size-3.5" aria-hidden="true" />
        ) : (
          <Copy className="size-3.5" aria-hidden="true" />
        )}
        {state === 'copied' ? 'Copied' : 'Copy'}
      </button>
      <span role="status" aria-live="polite" className="sr-only">
        {state === 'copied'
          ? 'Email address copied to clipboard.'
          : state === 'error'
            ? 'Could not copy automatically — please select the address and copy it.'
            : ''}
      </span>
      {state === 'error' && (
        <span className="text-[11px] text-[var(--copper-highlight)]" aria-hidden="true">
          Copy failed
        </span>
      )}
    </div>
  )
}
