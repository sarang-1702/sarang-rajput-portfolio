'use client'

import { useEffect, useRef } from 'react'

const STORAGE_KEY = 'sr-intro-seen'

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
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_60%_at_78%_35%,rgba(43,78,255,0.4),transparent_68%)]" />
      <div className="relative flex w-full max-w-[1520px] flex-col px-5 sm:px-8 lg:px-12">
        <div className="intro-rise eyebrow flex items-center justify-between gap-4 text-[#9fb0e0]">
          <span>Sarang Rajput — Portfolio</span>
          <span>Vol. 01 / 2026</span>
        </div>
        <p className="intro-rise mt-8 font-display text-[clamp(1.8rem,5.6vw,5rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.04em] md:mt-12">
          <span className="chrome-text">I Build</span>{' '}
          <span className="chrome-outline">What&rsquo;s</span>{' '}
          <span className="chrome-text">Next</span>
          <span className="text-[#3f63ff]">.</span>
        </p>
        <div className="mt-10 flex items-center gap-5">
          <span className="intro-bar h-px flex-1 bg-gradient-to-r from-[#2b4eff] via-[#6fe3ff] to-[#2b4eff]" />
          <span className="eyebrow text-[#9fb0e0]">Entering dimension 01 / 08</span>
        </div>
      </div>
    </div>
  )
}
