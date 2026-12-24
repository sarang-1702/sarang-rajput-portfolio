'use client'

import dynamic from 'next/dynamic'
import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const HeroObject = dynamic(() => import('@/components/hero-object'), { ssr: false })

function HeroRingFallback() {
  return (
    <div className="hero-ring-fallback">
      <svg
        viewBox="0 0 600 600"
        className="hero-ring-svg h-full w-full"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <linearGradient id="hero-chrome-outer" x1="12%" y1="8%" x2="88%" y2="92%">
            <stop offset="0%" stopColor="#090a0b" />
            <stop offset="16%" stopColor="#f5f5f1" />
            <stop offset="29%" stopColor="#1a1e20" />
            <stop offset="46%" stopColor="#aeb4b7" />
            <stop offset="60%" stopColor="#090a0b" />
            <stop offset="76%" stopColor="#e5e8e7" />
            <stop offset="88%" stopColor="#343b3f" />
            <stop offset="100%" stopColor="#090a0b" />
          </linearGradient>

          <linearGradient id="hero-chrome-rim" x1="82%" y1="14%" x2="18%" y2="86%">
            <stop offset="0%" stopColor="#e8e8e3" stopOpacity="0.9" />
            <stop offset="26%" stopColor="#626b70" stopOpacity="0.18" />
            <stop offset="52%" stopColor="#090a0b" stopOpacity="0.85" />
            <stop offset="74%" stopColor="#c58a68" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#f5f5f1" stopOpacity="0.55" />
          </linearGradient>

          <linearGradient id="hero-copper-fillet" x1="18%" y1="10%" x2="86%" y2="88%">
            <stop offset="0%" stopColor="#713d2c" stopOpacity="0.25" />
            <stop offset="38%" stopColor="#c58a68" stopOpacity="0.95" />
            <stop offset="64%" stopColor="#a65e3f" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#713d2c" stopOpacity="0.7" />
          </linearGradient>

          <radialGradient id="hero-ring-depth" cx="50%" cy="50%" r="50%">
            <stop offset="64%" stopColor="#090a0b" stopOpacity="0" />
            <stop offset="79%" stopColor="#e5e8e7" stopOpacity="0.06" />
            <stop offset="88%" stopColor="#a65e3f" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#090a0b" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="300" cy="300" r="292" fill="url(#hero-ring-depth)" />

        {/* Monumental liquid-chrome ring body */}
        <circle
          cx="300"
          cy="300"
          r="248"
          fill="none"
          stroke="url(#hero-chrome-outer)"
          strokeWidth="52"
        />

        {/* Crisp specular bevel edge */}
        <circle
          cx="300"
          cy="300"
          r="272"
          fill="none"
          stroke="url(#hero-chrome-rim)"
          strokeWidth="2.5"
        />
        <circle
          cx="300"
          cy="300"
          r="224"
          fill="none"
          stroke="rgba(229,232,231,0.34)"
          strokeWidth="1.5"
        />

        {/* Coaxial burnt-copper inner fillet */}
        <circle
          cx="300"
          cy="300"
          r="219"
          fill="none"
          stroke="url(#hero-copper-fillet)"
          strokeWidth="2.2"
        />
      </svg>
    </div>
  )
}

export function HeroBackdrop() {
  const stageRef = useRef<HTMLDivElement>(null)
  const scrollProgressRef = useRef(0)

  const [showObject, setShowObject] = useState(false)
  const [objectReady, setObjectReady] = useState(false)
  const [inView, setInView] = useState(true)
  const [tabVisible, setTabVisible] = useState(true)

  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const webglViewport = window.matchMedia('(min-width: 768px)')
    let webglAvailable = false
    try {
      const canvas = document.createElement('canvas')
      webglAvailable = Boolean(canvas.getContext('webgl2'))
    } catch {
      webglAvailable = false
    }

    const updateObjectVisibility = () => {
      const shouldShow = webglAvailable && webglViewport.matches && !motionPreference.matches
      setShowObject(shouldShow)
      if (!shouldShow) setObjectReady(false)
    }

    updateObjectVisibility()
    motionPreference.addEventListener('change', updateObjectVisibility)
    webglViewport.addEventListener('change', updateObjectVisibility)

    return () => {
      motionPreference.removeEventListener('change', updateObjectVisibility)
      webglViewport.removeEventListener('change', updateObjectVisibility)
    }
  }, [])

  // Pause WebGL frameloop off-screen or when tab is hidden.
  useEffect(() => {
    const heroSection = stageRef.current?.closest('section')
    if (!heroSection) return

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: '80px 0px', threshold: 0 },
    )
    observer.observe(heroSection)

    const onVisibilityChange = () => setTabVisible(!document.hidden)
    onVisibilityChange()
    document.addEventListener('visibilitychange', onVisibilityChange)

    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', onVisibilityChange)
    }
  }, [])

  // Feed GSAP ScrollTrigger progress into both Three.js (via ref) and CSS
  // custom property --hero-scroll (for synchronized backdrop fade & scroll cue).
  useEffect(() => {
    const heroSection = stageRef.current?.closest<HTMLElement>('section')
    if (!heroSection) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      heroSection.style.setProperty('--hero-scroll', '0')
      scrollProgressRef.current = 0
      return
    }

    gsap.registerPlugin(ScrollTrigger)
    const trigger = ScrollTrigger.create({
      trigger: heroSection,
      start: 'top top',
      end: 'bottom top',
      scrub: true,
      onUpdate: (self) => {
        scrollProgressRef.current = self.progress
        heroSection.style.setProperty('--hero-scroll', self.progress.toFixed(4))
      },
      onRefresh: (self) => {
        scrollProgressRef.current = self.progress
        heroSection.style.setProperty('--hero-scroll', self.progress.toFixed(4))
      },
    })

    return () => {
      trigger.kill()
      scrollProgressRef.current = 0
      heroSection.style.removeProperty('--hero-scroll')
    }
  }, [])

  return (
    <div ref={stageRef} className="pointer-events-none absolute inset-0" aria-hidden="true">
      {/* Layer 0 — pure obsidian void + restrained specular pole aura + grain */}
      <div className="hero-void absolute inset-0 z-0">
        <div className="hero-ring-aura absolute inset-0" />
        <div className="hero-vignette absolute inset-0" />
        <div className="bg-grain absolute inset-0 opacity-[0.12] mix-blend-overlay" />
      </div>

      {/* Layer 1 — centered monumental sculpture (CSS/SVG fallback + R3F Canvas) */}
      <div className="hero-sculpture-stage absolute inset-0 z-10 overflow-hidden">
        <div
          className={`hero-ring-shell transition-opacity duration-700 ${
            objectReady ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <HeroRingFallback />
        </div>

        {showObject && (
          <div
            className={`absolute inset-0 transition-opacity duration-700 ${
              objectReady ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <HeroObject
              active={inView && tabVisible}
              scrollProgressRef={scrollProgressRef}
              onReady={() => setObjectReady(true)}
              onError={() => {
                setShowObject(false)
                setObjectReady(false)
              }}
            />
          </div>
        )}
      </div>
    </div>
  )
}
