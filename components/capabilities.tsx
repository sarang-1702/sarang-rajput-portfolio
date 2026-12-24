'use client'

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUpRight } from 'lucide-react'
import { capabilities, type CapabilityGroup } from '@/lib/portfolio-data'
import { cn } from '@/lib/utils'

// Spatial coordinates (percentage of the 16:9 constellation field) placing
// all 7 verified domains as an asymmetric, balanced technical constellation.
const NODE_LAYOUT: Record<CapabilityGroup['id'], { x: number; y: number; size: 'lg' | 'md'; align: 'top' | 'bottom' }> = {
  software: { x: 18, y: 38, size: 'lg', align: 'bottom' },
  ai: { x: 41, y: 20, size: 'lg', align: 'top' },
  agentic: { x: 69, y: 25, size: 'md', align: 'top' },
  systems: { x: 33, y: 66, size: 'md', align: 'bottom' },
  product: { x: 56, y: 52, size: 'lg', align: 'bottom' },
  creative: { x: 83, y: 58, size: 'md', align: 'bottom' },
  research: { x: 50, y: 82, size: 'md', align: 'bottom' },
}

// Architectural mesh links connecting related domains.
const DOMAIN_EDGES: [CapabilityGroup['id'], CapabilityGroup['id']][] = [
  ['software', 'ai'],
  ['software', 'systems'],
  ['software', 'product'],
  ['software', 'creative'],
  ['ai', 'agentic'],
  ['ai', 'product'],
  ['ai', 'research'],
  ['agentic', 'systems'],
  ['agentic', 'product'],
  ['systems', 'product'],
  ['systems', 'research'],
  ['product', 'creative'],
  ['product', 'research'],
  ['creative', 'agentic'],
]

// Subtle outer ambient star vertices reinforcing the dark mesh aesthetic.
const AMBIENT_STARS = [
  { x: 6, y: 18 },
  { x: 12, y: 74 },
  { x: 25, y: 14 },
  { x: 58, y: 12 },
  { x: 88, y: 20 },
  { x: 93, y: 42 },
  { x: 76, y: 84 },
  { x: 22, y: 88 },
]

const AMBIENT_LINKS: [number, number][] = [
  [0, 2],
  [0, 1],
  [1, 7],
  [2, 3],
  [3, 4],
  [4, 5],
  [5, 6],
  [6, 7],
]

export function Capabilities() {
  const [activeId, setActiveId] = useState<CapabilityGroup['id']>(capabilities[0].id)
  const [hoveredId, setHoveredId] = useState<CapabilityGroup['id'] | null>(null)
  const sectionRef = useRef<HTMLElement>(null)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])

  const focusId = hoveredId ?? activeId
  const active = capabilities.find((group) => group.id === activeId) ?? capabilities[0]
  const activeIndex = capabilities.findIndex((group) => group.id === active.id)

  const connectedToFocus = useMemo(() => {
    const set = new Set<CapabilityGroup['id']>([focusId])
    for (const [a, b] of DOMAIN_EDGES) {
      if (a === focusId) set.add(b)
      if (b === focusId) set.add(a)
    }
    return set
  }, [focusId])

  useEffect(() => {
    const root = sectionRef.current
    if (!root) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    gsap.registerPlugin(ScrollTrigger)

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-atlas-edge]',
        { opacity: 0 },
        {
          opacity: 1,
          duration: 1.1,
          stagger: 0.03,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: root,
            start: 'top 72%',
            once: true,
          },
        },
      )

      gsap.fromTo(
        '[data-atlas-node]',
        { opacity: 0, scale: 0.82 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.75,
          stagger: 0.07,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: root,
            start: 'top 70%',
            once: true,
          },
        },
      )
    }, root)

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

  return (
    <section
      ref={sectionRef}
      id="stack"
      data-world="capabilities"
      data-header-theme="dark"
      aria-labelledby="stack-title"
      className="atlas-section world relative isolate overflow-hidden"
    >
      {/* Top tonal bridge easing from Chapter 02 / statement into Obsidian */}
      <div className="atlas-backdrop pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="atlas-horizon pointer-events-none absolute inset-x-0 bottom-0 h-[56%]" aria-hidden="true" />

      <div className="shell relative z-10 py-24 md:py-32">
        {/* Chapter header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--world-line)] pb-5">
          <p className="eyebrow flex items-center gap-3 text-[var(--liquid-silver)]">
            <span className="inline-block size-1.5 bg-[#a65e3f]" aria-hidden="true" />
            <span>03</span>
            <span className="opacity-35" aria-hidden="true">
              —
            </span>
            <span>Capability Atlas</span>
          </p>
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#aeb4b7]">
            07 Interconnected Domains · Verified Stack
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2
            id="stack-title"
            className="font-display text-[clamp(2.2rem,5vw,4.8rem)] font-semibold leading-[0.98] tracking-[-0.04em] text-[#e5e8e7] lg:col-span-7"
          >
            Spatial <span className="text-[#c58a68]">Atlas.</span>
          </h2>
          <p className="max-w-md text-[15px] leading-relaxed text-[#aeb4b7] lg:col-span-4 lg:col-start-9">
            Seven engineering domains mapped by how they connect across real builds, experiments,
            and published research — select any node to inspect its evidence.
          </p>
        </div>

        {/* Desktop interactive spatial constellation */}
        <div
          className="atlas-constellation relative mt-14 hidden aspect-[16/8.6] w-full overflow-hidden border border-[#aeb4b7]/15 bg-[#090a0b]/75 lg:block"
          onMouseLeave={() => setHoveredId(null)}
        >
          {/* Ambient corner registration marks */}
          <div
            className="pointer-events-none flex items-center justify-between px-5 pt-4 font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#626b70]"
            aria-hidden="true"
          >
            <span>Topology · Node Map</span>
            <span>
              Active: <span className="text-[#c58a68]">{active.code}</span> /{' '}
              {connectedToFocus.size - 1} links
            </span>
          </div>

          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            {/* Outer ambient mesh */}
            {AMBIENT_LINKS.map(([i, j]) => (
              <line
                key={`amb-${i}-${j}`}
                data-atlas-edge
                x1={AMBIENT_STARS[i].x}
                y1={AMBIENT_STARS[i].y}
                x2={AMBIENT_STARS[j].x}
                y2={AMBIENT_STARS[j].y}
                stroke="rgba(174,180,183,0.09)"
                strokeWidth="1"
                vectorEffect="non-scaling-stroke"
              />
            ))}
            {AMBIENT_STARS.map((star, index) => (
              <circle
                key={`star-${index}`}
                cx={star.x}
                cy={star.y}
                r="0.32"
                fill="rgba(229,232,231,0.35)"
              />
            ))}

            {/* Domain interconnections */}
            {DOMAIN_EDGES.map(([from, to]) => {
              const isHighlighted = from === focusId || to === focusId
              return (
                <line
                  key={`${from}-${to}`}
                  data-atlas-edge
                  x1={NODE_LAYOUT[from].x}
                  y1={NODE_LAYOUT[from].y}
                  x2={NODE_LAYOUT[to].x}
                  y2={NODE_LAYOUT[to].y}
                  className={cn(
                    'atlas-edge',
                    isHighlighted && 'atlas-edge--active',
                  )}
                  stroke={
                    isHighlighted
                      ? 'rgba(197, 138, 104, 0.78)'
                      : 'rgba(174, 180, 183, 0.22)'
                  }
                  strokeWidth={isHighlighted ? 1.4 : 1}
                  vectorEffect="non-scaling-stroke"
                />
              )
            })}
          </svg>

          {/* 7 Interactive Metallic Chrome Sphere Nodes */}
          <div
            role="tablist"
            aria-label="Engineering capability domains"
            className="absolute inset-0"
          >
            {capabilities.map((group, index) => {
              const pos = NODE_LAYOUT[group.id]
              const isActive = group.id === activeId
              const isNeighbor = connectedToFocus.has(group.id) && !isActive

              return (
                <button
                  key={group.id}
                  ref={(el) => {
                    tabRefs.current[index] = el
                  }}
                  id={`tech-tab-${group.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls="tech-panel"
                  tabIndex={isActive ? 0 : -1}
                  data-atlas-node
                  data-active={isActive ? 'true' : 'false'}
                  data-neighbor={isNeighbor ? 'true' : 'false'}
                  onClick={() => setActiveId(group.id)}
                  onMouseEnter={() => setHoveredId(group.id)}
                  onFocus={() => setHoveredId(group.id)}
                  onBlur={() => setHoveredId(null)}
                  onKeyDown={(event) => onTabKeyDown(event, index)}
                  style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                  className="atlas-node group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer focus:outline-none"
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      'atlas-sphere',
                      pos.size === 'lg' ? 'size-11' : 'size-8',
                    )}
                  />
                  <span
                    className={cn(
                      'atlas-node-label pointer-events-none absolute left-1/2 -translate-x-1/2 whitespace-nowrap text-center',
                      pos.align === 'top' ? 'bottom-[calc(100%+12px)]' : 'top-[calc(100%+12px)]',
                    )}
                  >
                    <span className="block font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#c58a68]">
                      0{index + 1} · {group.code}
                    </span>
                    <span className="mt-0.5 block text-[12.5px] font-medium tracking-[-0.01em] text-[#e5e8e7]">
                      {group.title}
                    </span>
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Tablet & Mobile structured selector (touch-first, no cramped spiderweb) */}
        <div
          role="tablist"
          aria-label="Engineering capability domains"
          className="mt-10 grid grid-cols-1 gap-px overflow-hidden border border-[#aeb4b7]/18 bg-[#aeb4b7]/15 sm:grid-cols-2 lg:hidden"
        >
          {capabilities.map((group, index) => {
            const isActive = group.id === activeId
            return (
              <button
                key={group.id}
                type="button"
                role="tab"
                id={`tech-tab-mobile-${group.id}`}
                aria-selected={isActive}
                aria-controls="tech-panel"
                onClick={() => setActiveId(group.id)}
                className={cn(
                  'flex items-center gap-3.5 bg-[#0e1012] px-4 py-4 text-left transition-colors',
                  isActive && 'bg-[#1a1e20]',
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    'atlas-sphere size-5 shrink-0',
                    isActive && 'atlas-sphere--active',
                  )}
                />
                <span className="min-w-0 flex-1">
                  <span className="block font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#c58a68]">
                    0{index + 1} · {group.code}
                  </span>
                  <span className="mt-0.5 block truncate text-sm font-medium text-[#e5e8e7]">
                    {group.title}
                  </span>
                </span>
              </button>
            )
          })}
        </div>

        {/* Dedicated inspection region (connected capabilities & verified evidence) */}
        <div
          id="tech-panel"
          role="tabpanel"
          aria-labelledby={`tech-tab-${active.id}`}
          className="mt-6 border border-[#aeb4b7]/18 bg-[#111416]/90 p-6 md:p-8"
        >
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#c58a68]">
                Domain 0{activeIndex + 1} / 07 · {active.code}
              </p>
              <h3 className="mt-3 font-display text-2xl font-semibold tracking-[-0.025em] text-[#e5e8e7] md:text-3xl">
                {active.title}
              </h3>
              <p className="mt-3 max-w-md text-[14.5px] leading-relaxed text-[#aeb4b7]">
                {active.blurb}
              </p>
            </div>

            <div className="lg:col-span-7">
              <p className="eyebrow text-[#626b70]">Verified capabilities &amp; tools</p>
              <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 border-b border-[#aeb4b7]/15 pb-5">
                {active.items.map((item) => (
                  <li
                    key={item}
                    className="inline-flex items-center gap-2 text-[13.5px] font-medium text-[#e5e8e7]"
                  >
                    <span
                      className="size-1 rounded-full bg-[#c58a68]"
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>

              <p className="eyebrow mt-5 text-[#626b70]">Supporting evidence</p>
              <div className="mt-3 grid gap-2.5 sm:grid-cols-2 xl:grid-cols-3">
                {active.evidence.map((item) => (
                  <a
                    key={`${active.id}-${item.label}`}
                    href={item.href}
                    className="group border border-[#aeb4b7]/16 bg-[#090a0b]/70 px-3.5 py-3 transition-colors hover:border-[#a65e3f]"
                  >
                    <span className="flex items-center justify-between gap-2 text-xs font-semibold text-[#e5e8e7] group-hover:text-[#c58a68]">
                      <span className="truncate">{item.label}</span>
                      <ArrowUpRight className="size-3.5 shrink-0 opacity-60" aria-hidden="true" />
                    </span>
                    <span className="mt-1 block text-[11px] text-[#93999a]">{item.note}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
