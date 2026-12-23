'use client'

import { useEffect, useRef } from 'react'
import { profile } from '@/lib/portfolio-data'

const STORAGE_KEY = 'sr-intro-seen'
const nameParts = profile.name.toUpperCase().split(' ')

// Purely presentational: the curtain and its reveal are driven by CSS in
// globals.css so they lift even before hydration (and without JS). This
// component only records that the visitor has seen the intro.
export function SiteIntro() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return
    if (document.getElementById('intro-skip-style')) return

    const onAnimationEnd = (event: AnimationEvent) => {
      if (event.animationName !== 'intro-lift') return
      try {
        sessionStorage.setItem(STORAGE_KEY, '1')
      } catch {
        // Storage can be unavailable in hardened browsers — the intro still lifts.
      }
    }

    element.addEventListener('animationend', onAnimationEnd)
    return () => element.removeEventListener('animationend', onAnimationEnd)
  }, [])

  return (
    <div ref={ref} className="intro" aria-hidden="true">
      <div className="bg-grain pointer-events-none absolute inset-0 opacity-[0.16] mix-blend-overlay" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(48%_58%_at_78%_35%,rgba(197,138,104,0.11),transparent_68%)]" />
      <div className="relative flex w-full max-w-[1520px] flex-col px-5 sm:px-8 lg:px-12">
        <div className="intro-rise eyebrow flex items-center justify-between gap-4 text-[var(--text-secondary)]">
          <span>Sarang Rajput — Portfolio</span>
          <span>Vol. 01 / 2026</span>
        </div>
        <p className="intro-rise mt-8 font-display text-[clamp(2.2rem,9vw,8rem)] font-extrabold uppercase leading-[0.84] tracking-[-0.055em] md:mt-12">
          <span className="chrome-text block">{nameParts[0]}</span>
          <span className="chrome-text hero-name-second block">{nameParts.slice(1).join(' ')}</span>
        </p>
        <div className="mt-10 flex items-center gap-5">
          <span className="intro-bar h-px flex-1 bg-gradient-to-r from-[var(--burnt-copper)] via-[var(--liquid-silver)] to-[var(--burnt-copper)]" />
          <span className="eyebrow text-[var(--text-secondary)]">Entering dimension 01 / 08</span>
        </div>
      </div>
    </div>
  )
}
