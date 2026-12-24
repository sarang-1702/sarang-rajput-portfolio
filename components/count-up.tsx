'use client'

import { useEffect, useRef } from 'react'
import { animate, useInView } from 'motion/react'

export function CountUp({
  value,
  suffix = '',
  duration = 1.4,
  className,
}: {
  value: number
  suffix?: string
  duration?: number
  className?: string
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const valueRef = useRef<HTMLSpanElement>(null)
  const hasAnimatedRef = useRef(false)
  const inView = useInView(ref, { once: true, amount: 0.35 })

  useEffect(() => {
    const target = valueRef.current
    if (!target) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      hasAnimatedRef.current = true
      target.textContent = `${value}${suffix}`
      return
    }

    if (!hasAnimatedRef.current && !inView) {
      target.textContent = `0${suffix}`
    }
  }, [value, suffix, inView])

  useEffect(() => {
    const target = valueRef.current
    if (!target || !inView || hasAnimatedRef.current) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      hasAnimatedRef.current = true
      target.textContent = `${value}${suffix}`
      return
    }

    hasAnimatedRef.current = true
    target.textContent = `0${suffix}`

    const controls = animate(0, value, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        target.textContent = `${Math.round(latest)}${suffix}`
      },
      onComplete: () => {
        target.textContent = `${value}${suffix}`
      },
    })

    return () => controls.stop()
  }, [inView, value, suffix, duration])

  return (
    <span ref={ref} className={`inline-grid align-baseline tabular-nums ${className ?? ''}`}>
      <span aria-hidden="true" className="invisible col-start-1 row-start-1">
        {value}
        {suffix}
      </span>
      <span ref={valueRef} aria-hidden="true" className="col-start-1 row-start-1">
        {value}
        {suffix}
      </span>
      <span className="sr-only">
        {value}
        {suffix}
      </span>
    </span>
  )
}
