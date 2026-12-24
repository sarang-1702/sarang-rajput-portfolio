'use client'

import { useEffect } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { scrollToHash, setLenisInstance } from '@/lib/smooth-scroll-controller'

export function SmoothScroll() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let lenis: Lenis | null = null
    let raf: ((time: number) => void) | null = null

    if (!reduce) {
      lenis = new Lenis({
        duration: 1.1,
        wheelMultiplier: 0.9,
        touchMultiplier: 1.4,
      })
      setLenisInstance(lenis)
      lenis.on('scroll', ScrollTrigger.update)
      raf = (time: number) => lenis?.raf(time * 1000)
      gsap.ticker.add(raf)
      gsap.ticker.lagSmoothing(0)
    }

    const refresh = () => ScrollTrigger.refresh()

    const handleAnchorClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return
      }

      const anchor = (event.target as Element | null)?.closest<HTMLAnchorElement>(
        'a[href^="#"]',
      )
      if (!anchor) return

      const hash = anchor.getAttribute('href')
      if (!hash || hash === '#') return

      const target = document.querySelector(hash)
      if (!target) return

      event.preventDefault()
      scrollToHash(hash)
      window.history.replaceState(null, '', hash)
    }

    document.addEventListener('click', handleAnchorClick)
    if (document.readyState === 'complete') {
      refresh()
    } else {
      window.addEventListener('load', refresh, { once: true })
    }

    // Pause continuous CSS animations in sections/marquees that are well off-screen.
    const animatedTargets = Array.from(
      document.querySelectorAll<HTMLElement>('main > section, main > .marquee'),
    )
    let animObserver: IntersectionObserver | null = null
    if (!reduce && animatedTargets.length > 0 && 'IntersectionObserver' in window) {
      animObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            const el = entry.target as HTMLElement
            if (entry.isIntersecting) {
              delete el.dataset.animPaused
            } else {
              el.dataset.animPaused = 'true'
            }
          }
        },
        { rootMargin: '120px 0px', threshold: 0 },
      )
      animatedTargets.forEach((el) => animObserver?.observe(el))
    }

    // Web fonts and the intro curtain can shift measurements for pinned scenes.
    let cancelled = false
    document.fonts?.ready.then(() => {
      if (!cancelled) ScrollTrigger.refresh()
    })
    const settle = window.setTimeout(refresh, 1750)

    return () => {
      cancelled = true
      animObserver?.disconnect()
      animatedTargets.forEach((el) => delete el.dataset.animPaused)
      document.removeEventListener('click', handleAnchorClick)
      window.removeEventListener('load', refresh)
      window.clearTimeout(settle)
      if (raf) gsap.ticker.remove(raf)
      setLenisInstance(null)
      lenis?.destroy()
    }
  }, [])

  return null
}
