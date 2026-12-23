'use client'

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from 'react'
import { motion, useReducedMotion } from 'motion/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { capabilities, type CapabilityGroup } from '@/lib/portfolio-data'
import { ChapterMark } from '@/components/chapter-mark'
import { cn } from '@/lib/utils'

function orbitPositions(count: number) {
  const rx = 33
  const ry = 29
  return Array.from({ length: count }, (_, index) => {
    const angle = (-90 + (360 / count) * index) * (Math.PI / 180)
    return {
      x: 50 + rx * Math.cos(angle),
      y: 50 + ry * Math.sin(angle),
    }
  })
}

export function Capabilities() {
  const [activeId, setActiveId] = useState<CapabilityGroup['id']>(capabilities[0].id)
  const active = capabilities.find((group) => group.id === activeId) ?? capabilities[0]
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const sectionRef = useRef<HTMLElement>(null)
  const wordRef = useRef<HTMLSpanElement>(null)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!sectionRef.current || !wordRef.current) return
    gsap.registerPlugin(ScrollTrigger)

    const ctx = gsap.context(() => {
      gsap.fromTo(
        wordRef.current,
        { xPercent: 4 },
        {
          xPercent: -12,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        },
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const onTabKeyDown = useCallback(
    (event: ReactKeyboardEvent<HTMLButtonElement>, index: number) => {
      const keys = ['ArrowDown', 'ArrowRight', 'ArrowUp', 'ArrowLeft', 'Home', 'End']
      if (!keys.includes(event.key)) return
      event.preventDefault()

      let next = index
      if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
        next = (index + 1) % capabilities.length
      } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
        next = (index - 1 + capabilities.length) % capabilities.length
      } else if (event.key === 'Home') {
        next = 0
      } else if (event.key === 'End') {
        next = capabilities.length - 1
      }

      setActiveId(capabilities[next].id)
      tabRefs.current[next]?.focus()
    },
    [],
  )

  const positions = orbitPositions(active.items.length)

  return (
    <section
      ref={sectionRef}
      id="stack"
      data-world="capabilities"
      data-header-theme="dark"
      aria-labelledby="stack-title"
      className="world relative isolate overflow-hidden"
    >
      <div className="capabilities-stage pointer-events-none absolute inset-0" aria-hidden="true" />
      <span
        ref={wordRef}
        aria-hidden="true"
        className="tech-word pointer-events-none absolute left-1/2 top-[9%] -translate-x-1/2 select-none whitespace-nowrap font-display text-[30vw] font-extrabold uppercase leading-none"
      >
        Stack
      </span>

      <div className="shell relative py-24 md:py-32">
        <ChapterMark index="03" label="Technology" />

        <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-end">
          <h2
            id="stack-title"
            className="font-display text-[clamp(2rem,4.6vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.035em] lg:col-span-7"
          >
            An evolving toolkit.
          </h2>
          <p className="text-base leading-relaxed t-muted lg:col-span-4 lg:col-start-9">
            No scores, no percentages — a living map of the languages, frameworks, and ideas
            I build with, updated as I explore.
          </p>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div
            role="tablist"
            aria-orientation="vertical"
            aria-label="Technical capability areas"
            className="lg:col-span-5"
          >
            {capabilities.map((group, index) => {
              const isActive = group.id === activeId
              return (
                <button
                  key={group.id}
                  ref={(element) => {
                    tabRefs.current[index] = element
                  }}
                  id={`tech-tab-${group.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls="tech-panel"
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setActiveId(group.id)}
                  onKeyDown={(event) => onTabKeyDown(event, index)}
                  className={cn(
                    'group block w-full border-t border-[var(--world-line)] py-5 text-left transition-colors duration-300 first:border-t-0 focus-visible:outline-2',
                  )}
                >
                  <span className="flex items-baseline justify-between gap-4">
                    <span className="flex items-baseline gap-4">
                      <span className="eyebrow t-muted">0{index + 1}</span>
                      <span
                        className={cn(
                          'font-display text-xl font-semibold tracking-[-0.025em] transition-colors duration-300 md:text-3xl',
                          isActive ? 't-accent' : 'group-hover:t-accent',
                        )}
                      >
                        {group.title}
                      </span>
                    </span>
                    <span className="eyebrow hidden shrink-0 t-muted sm:block">
                      {group.code}
                    </span>
                  </span>
                  {isActive && (
                    <span className="mt-2 block max-w-md text-sm leading-relaxed t-muted">
                      {group.blurb}
                    </span>
                  )}
                </button>
              )
            })}
            <div className="border-t border-[var(--world-line)]" />
          </div>

          <div className="lg:col-span-7">
            <div
              id="tech-panel"
              role="tabpanel"
              aria-labelledby={`tech-tab-${active.id}`}
              className="relative overflow-hidden border border-[var(--world-line)] bg-[#111416]/85 backdrop-blur-sm"
            >
              <div className="flex items-center justify-between gap-4 border-b border-[var(--world-line)] px-4 py-3 md:px-5">
                <p className="eyebrow text-[var(--titanium)]">
                  System map <span className="opacity-50">/</span> {active.code}
                </p>
                <p className="eyebrow t-muted">
                  {active.items.length} nodes <span className="opacity-50">/</span> SR
                </p>
              </div>

              {/* Desktop constellation */}
              <div className="constellation-map relative hidden aspect-[1/0.88] w-full lg:block">
                <svg
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  className="absolute inset-0 h-full w-full"
                  aria-hidden="true"
                >
                  <ellipse
                    cx="50"
                    cy="50"
                    rx="33"
                    ry="29"
                    fill="none"
                    stroke="rgba(174,180,183,0.18)"
                    strokeWidth="1"
                    strokeDasharray="1.5 3"
                    vectorEffect="non-scaling-stroke"
                  />
                  {positions.map((position, index) => (
                    <line
                      key={`${active.id}-${index}`}
                      x1="50"
                      y1="50"
                      x2={position.x}
                      y2={position.y}
                      className="constellation-line"
                      stroke="rgba(174,180,183,0.22)"
                      strokeWidth="1"
                      vectorEffect="non-scaling-stroke"
                    />
                  ))}
                  <circle
                    cx="50"
                    cy="50"
                    r="11"
                    fill="none"
                    stroke="rgba(197,138,104,0.32)"
                    strokeWidth="1"
                    vectorEffect="non-scaling-stroke"
                  />
                </svg>

                <div className="constellation-hub absolute left-1/2 top-1/2 flex size-28 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full text-center">
                  <span className="eyebrow text-[9px] text-[var(--text-secondary)]">Core</span>
                  <span className="mt-1 font-display text-lg font-bold tracking-[-0.02em] text-[var(--liquid-silver)]">
                    {active.code}
                  </span>
                </div>

                <motion.ul
                  key={active.id}
                  aria-hidden="true"
                  className="absolute inset-0"
                  initial="hidden"
                  animate="show"
                  variants={{ show: { transition: { staggerChildren: 0.07, delayChildren: 0.08 } } }}
                >
                  {active.items.map((item, index) => (
                    <motion.li
                      key={item}
                      className="absolute -translate-x-1/2 -translate-y-1/2"
                      style={{
                        left: `${positions[index].x}%`,
                        top: `${positions[index].y}%`,
                      }}
                      variants={{
                        hidden: { opacity: 0, scale: 0.82 },
                        show: { opacity: 1, scale: 1 },
                      }}
                      transition={
                        reduceMotion
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 240, damping: 22 }
                      }
                    >
                      <span className="node-chip">
                        <span className="node-chip__dot" />
                        {item}
                      </span>
                    </motion.li>
                  ))}
                </motion.ul>
              </div>

              {/* Mobile list */}
              <ul className="flex flex-wrap gap-2 p-5 lg:hidden">
                {active.items.map((item) => (
                  <li
                    key={item}
                    className="inline-flex items-center gap-2 border border-[var(--world-line)] bg-white/[0.04] px-3 py-2 text-sm font-medium"
                  >
                    <span className="node-chip__dot" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
