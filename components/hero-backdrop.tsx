'use client'

import dynamic from 'next/dynamic'
import { useEffect, useState } from 'react'

const HeroObject = dynamic(() => import('@/components/hero-object'), { ssr: false })

export function HeroBackdrop() {
  const [showObject, setShowObject] = useState(false)
  const [objectReady, setObjectReady] = useState(false)

  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const desktopViewport = window.matchMedia('(min-width: 900px)')
    let webglAvailable = false
    try {
      const canvas = document.createElement('canvas')
      webglAvailable = Boolean(canvas.getContext('webgl2'))
    } catch {
      webglAvailable = false
    }

    const updateObjectVisibility = () => {
      const shouldShow = webglAvailable && desktopViewport.matches && !motionPreference.matches
      setShowObject(shouldShow)
      if (!shouldShow) setObjectReady(false)
    }

    updateObjectVisibility()
    motionPreference.addEventListener('change', updateObjectVisibility)
    desktopViewport.addEventListener('change', updateObjectVisibility)

    return () => {
      motionPreference.removeEventListener('change', updateObjectVisibility)
      desktopViewport.removeEventListener('change', updateObjectVisibility)
    }
  }, [])

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="hero-glow absolute inset-0" />
      <div className="hero-grid" />
      <div className="hero-vignette absolute inset-0" />
      <div className="bg-grain absolute inset-0 opacity-[0.16] mix-blend-overlay" />

      <div className="hero-sculpture-wrap absolute top-[42%] hidden -translate-y-1/2 overflow-hidden md:block">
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
