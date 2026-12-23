'use client'

import dynamic from 'next/dynamic'
import { useEffect, useState } from 'react'

const HeroObject = dynamic(() => import('@/components/hero-object'), { ssr: false })

export function HeroBackdrop() {
  const [showObject, setShowObject] = useState(false)
  const [objectReady, setObjectReady] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!window.matchMedia('(min-width: 900px)').matches) return

    try {
      const canvas = document.createElement('canvas')
      // Three.js needs WebGL 2 — checking that keeps the canvas from mounting
      // on software-only environments, where the CSS sculpture takes over.
      if (!canvas.getContext('webgl2')) return
    } catch {
      return
    }

    setShowObject(true)
  }, [])

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="hero-glow absolute inset-0" />
      <div className="hero-grid" />
      <div className="hero-vignette absolute inset-0" />
      <div className="bg-grain absolute inset-0 opacity-[0.16] mix-blend-overlay" />

      <div className="absolute right-[-7%] top-[42%] hidden h-[min(52vw,660px)] w-[min(52vw,660px)] -translate-y-1/2 md:block">
        {!objectReady && (
          <div className="hero-sculpture">
            <span className="hero-sculpture__glow" />
            <span className="hero-sculpture__ring hero-sculpture__ring--a" />
            <span className="hero-sculpture__ring hero-sculpture__ring--b" />
            <span className="hero-sculpture__ring hero-sculpture__ring--c" />
            <span className="hero-sculpture__tube" />
            <span className="hero-sculpture__sphere hero-sculpture__sphere--a" />
            <span className="hero-sculpture__sphere hero-sculpture__sphere--b" />
          </div>
        )}
        {showObject && (
          <HeroObject
            onReady={() => setObjectReady(true)}
            onError={() => {
              setShowObject(false)
              setObjectReady(false)
            }}
          />
        )}
      </div>
    </div>
  )
}
