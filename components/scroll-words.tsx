'use client'

import { Fragment, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { cn } from '@/lib/utils'

export function ScrollWords({
  text,
  accentFrom,
  className,
  accentClassName = 'chrome-text',
}: {
  text: string
  accentFrom?: string
  className?: string
  accentClassName?: string
}) {
  const ref = useRef<HTMLParagraphElement>(null)
  const words = text.split(' ')
  const accentIndex = accentFrom
    ? words.findIndex((word) => word.toLowerCase().startsWith(accentFrom.toLowerCase()))
    : -1

  useEffect(() => {
    const element = ref.current
    if (!element) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    gsap.registerPlugin(ScrollTrigger)

    const ctx = gsap.context(() => {
      const targets = element.querySelectorAll<HTMLElement>('[data-word]')
      gsap.fromTo(
        targets,
        { opacity: 0.16 },
        {
          opacity: 1,
          ease: 'none',
          stagger: 0.12,
          scrollTrigger: {
            trigger: element,
            start: 'top 84%',
            end: 'bottom 48%',
            scrub: 0.5,
          },
        },
      )
    }, element)

    return () => ctx.revert()
  }, [])

  return (
    <p ref={ref} className={className}>
      {words.map((word, index) => {
        const isAccent = accentIndex !== -1 && index >= accentIndex
        return (
          <Fragment key={`${word}-${index}`}>
            <span data-word className={cn(isAccent && accentClassName)}>
              {word}
            </span>
            {index < words.length - 1 ? ' ' : null}
          </Fragment>
        )
      })}
    </p>
  )
}
