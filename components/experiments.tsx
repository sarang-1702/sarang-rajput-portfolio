'use client'

import { useCallback, useRef, useState, type PointerEvent as ReactPointerEvent, type ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { archiveProjects, type ArchiveProject } from '@/lib/portfolio-data'
import { ChapterMark } from '@/components/chapter-mark'
import { cn } from '@/lib/utils'

type ArchiveFilter = 'all' | ArchiveProject['group']

const filterOptions: { id: ArchiveFilter; label: string; count: string }[] = [
  { id: 'all', label: 'All Exhibits', count: '04' },
  { id: 'research-ml', label: 'Research & ML', count: '02' },
  { id: 'systems-applied', label: 'Systems & Applied', count: '02' },
]

const accentMap: Record<
  ArchiveProject['motif'],
  { hex: string; secondary: string; softBg: string; border: string; text: string }
> = {
  pashunet: {
    hex: '#C8FF45',
    secondary: '#865CFF',
    softBg: 'rgba(200, 255, 69, 0.08)',
    border: 'rgba(200, 255, 69, 0.34)',
    text: 'text-[#C8FF45]',
  },
  emergency: {
    hex: '#FF725E',
    secondary: '#54DFFF',
    softBg: 'rgba(255, 114, 94, 0.09)',
    border: 'rgba(255, 114, 94, 0.36)',
    text: 'text-[#FF725E]',
  },
  sentiment: {
    hex: '#B18CFF',
    secondary: '#54DFFF',
    softBg: 'rgba(177, 140, 255, 0.1)',
    border: 'rgba(177, 140, 255, 0.38)',
    text: 'text-[#B18CFF]',
  },
  plagiarism: {
    hex: '#54DFFF',
    secondary: '#865CFF',
    softBg: 'rgba(84, 223, 255, 0.09)',
    border: 'rgba(84, 223, 255, 0.34)',
    text: 'text-[#54DFFF]',
  },
}

const sentimentFragments = [
  { text: 'worth the wait', label: 'POS', color: '#C8FF45', width: '78%' },
  { text: 'loved it', label: 'POS', color: '#54DFFF', width: '92%' },
  { text: 'okay, I guess', label: 'NEU', color: '#B18CFF', width: '48%' },
  { text: 'delivery was late', label: 'NEG', color: '#FF725E', width: '66%' },
] as const

const abstractBlockA = [
  { w: '42%', match: false },
  { w: '78%', match: true },
  { w: '64%', match: true },
  { w: '88%', match: true },
  { w: '36%', match: false },
  { w: '72%', match: true },
  { w: '52%', match: false },
]

const abstractBlockB = [
  { w: '54%', match: false },
  { w: '74%', match: true },
  { w: '61%', match: true },
  { w: '82%', match: true },
  { w: '46%', match: false },
  { w: '68%', match: true },
  { w: '28%', match: false },
]

function PashuNetMotif() {
  return (
    <div className="archive-motif relative overflow-hidden border border-[#C8FF45]/28 bg-[#0E0F1A]/92 p-4 md:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[9px] uppercase tracking-[0.16em]">
        <span className="inline-flex items-center gap-2 text-[#C8FF45]">
          <span className="archive-pulse size-1.5 rounded-full bg-[#C8FF45]" aria-hidden="true" />
          CV Capture Frame · Concept
        </span>
        <span className="text-[#B18CFF]">SIH25005 · AR Guide</span>
      </div>

      <div className="relative mt-3 overflow-hidden border border-[#865CFF]/30 bg-[#09090F]">
        <svg
          viewBox="0 0 420 236"
          className="block h-auto w-full"
          role="img"
          aria-label="Abstract computer-vision framing concept with a minimal bovine silhouette and explainable trait callout boxes"
        >
          {/* Topographic terrain wave lines */}
          <g fill="none" stroke="rgba(134,92,255,0.22)" strokeWidth="0.9">
            <path d="M-10 176 Q100 148 210 178 T430 162" />
            <path d="M-10 198 Q120 170 240 202 T430 186" />
            <path d="M-10 220 Q110 198 220 220 T430 210" />
          </g>

          {/* Subtle dot grid */}
          <pattern id="pn-dots" x="0" y="0" width="22" height="22" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="0.8" fill="rgba(240,240,244,0.12)" />
          </pattern>
          <rect width="420" height="236" fill="url(#pn-dots)" />

          {/* AR framing bracket */}
          <g stroke="#C8FF45" strokeWidth="1.6" fill="none" opacity="0.9">
            <path d="M62 60 V36 H86" />
            <path d="M358 60 V36 H334" />
            <path d="M62 174 V198 H86" />
            <path d="M358 174 V198 H334" />
          </g>

          {/* Abstract geometric livestock silhouette (stylized editorial contour) */}
          <path
            d="M116 146 L122 114 Q126 92 152 88 L224 84 Q248 82 262 68 L280 56 L296 62 Q306 66 312 78 L314 96 Q312 104 300 106 L282 108 L272 132 L270 172 L254 172 L252 138 L236 138 L232 172 L216 172 L216 140 L166 142 L162 172 L146 172 L144 138 L128 172 L114 172 Z"
            fill="rgba(200,255,69,0.08)"
            stroke="#C8FF45"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          {/* Trait landmark nodes */}
          <g fill="#B18CFF">
            <circle cx="290" cy="68" r="3" />
            <circle cx="242" cy="84" r="3" />
            <circle cx="152" cy="88" r="3" />
            <circle cx="192" cy="112" r="3" />
          </g>
          {/* Dashed explainable trait links */}
          <g stroke="rgba(177,140,255,0.65)" strokeWidth="1" strokeDasharray="3 3" fill="none">
            <path d="M290 68 L330 52" />
            <path d="M152 88 L98 66" />
            <path d="M192 112 L94 148" />
          </g>
          <text x="333" y="54" fill="#F0F0F4" fontSize="8" fontFamily="monospace">
            HORN / HEAD
          </text>
          <text x="20" y="64" fill="#F0F0F4" fontSize="8" fontFamily="monospace">
            BACKLINE
          </text>
          <text x="20" y="152" fill="#C8FF45" fontSize="8" fontFamily="monospace">
            TRAIT VECTOR
          </text>
        </svg>

        {/* Acid-lime computer-vision scan sweep */}
        <div className="archive-scan archive-scan--lime" aria-hidden="true" />
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[8.5px] uppercase tracking-[0.14em] text-[#F0F0F4]/62">
        <span>Proposed concept · AR &amp; offline workflow</span>
        <span className="text-[#C8FF45]">Illustrative visual</span>
      </div>
    </div>
  )
}

function EmergencyMotif() {
  return (
    <div className="archive-motif relative overflow-hidden border border-[#FF725E]/32 bg-[#0D1020]/94 p-4 md:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[9px] uppercase tracking-[0.16em]">
        <span className="inline-flex items-center gap-2 text-[#FF725E]">
          <span className="archive-pulse size-1.5 rounded-full bg-[#FF725E]" aria-hidden="true" />
          Graph Dispatch Model
        </span>
        <span className="text-[#54DFFF]">Prototype · Demo</span>
      </div>

      <div className="relative mt-3 overflow-hidden border border-[#54DFFF]/26 bg-[#09090F]">
        <svg
          viewBox="0 0 420 226"
          className="block h-auto w-full"
          role="img"
          aria-label="Abstract emergency operations network graph with concentric radar rings and signal routing lines"
        >
          {/* Coordinate grid */}
          <g stroke="rgba(84,223,255,0.08)" strokeWidth="0.75">
            {[70, 140, 210, 280, 350].map((x) => (
              <line key={x} x1={x} y1="0" x2={x} y2="226" />
            ))}
            {[56, 113, 170].map((y) => (
              <line key={y} x1="0" y1={y} x2="420" y2={y} />
            ))}
          </g>

          {/* Radar concentric rings */}
          <g fill="none" stroke="rgba(84,223,255,0.22)" strokeWidth="1">
            <circle cx="210" cy="113" r="34" />
            <circle cx="210" cy="113" r="68" strokeDasharray="3 4" />
            <circle cx="210" cy="113" r="100" />
          </g>

          {/* Rotating radar sweep arm */}
          <g className="archive-radar-sweep" style={{ transformOrigin: '210px 113px' }}>
            <path
              d="M210 113 L210 13 A100 100 0 0 1 286 48 Z"
              fill="rgba(84,223,255,0.12)"
            />
            <line x1="210" y1="113" x2="286" y2="48" stroke="#54DFFF" strokeWidth="1.2" opacity="0.85" />
          </g>

          {/* Graph-based routing edges */}
          <g fill="none" strokeWidth="1.4" className="archive-route-flow">
            <path d="M96 66 L210 113 L324 72" stroke="#54DFFF" strokeDasharray="5 5" />
            <path d="M128 168 L210 113 L308 164" stroke="#FF725E" strokeDasharray="4 4" />
            <path d="M96 66 L128 168" stroke="rgba(177,140,255,0.5)" strokeDasharray="3 4" />
            <path d="M324 72 L308 164" stroke="rgba(177,140,255,0.5)" strokeDasharray="3 4" />
          </g>

          {/* Nodes */}
          <g>
            {/* Central command hub */}
            <circle cx="210" cy="113" r="8" fill="#09090F" stroke="#F0F0F4" strokeWidth="2" />
            <circle cx="210" cy="113" r="3" fill="#54DFFF" />

            {/* Priority request node (Coral) */}
            <circle cx="308" cy="164" r="6" fill="#FF725E" />
            <circle cx="308" cy="164" r="12" fill="none" stroke="#FF725E" strokeOpacity="0.45" />
            <text x="324" y="168" fill="#FF725E" fontSize="8" fontFamily="monospace">
              P1 REQ
            </text>

            {/* Secondary resource nodes */}
            <circle cx="96" cy="66" r="5" fill="#54DFFF" />
            <text x="52" y="54" fill="#F0F0F4" fontSize="8" fontFamily="monospace">
              UNIT-A
            </text>

            <circle cx="324" cy="72" r="5" fill="#B18CFF" />
            <text x="332" y="66" fill="#B18CFF" fontSize="8" fontFamily="monospace">
              HUB-02
            </text>

            <circle cx="128" cy="168" r="4.5" fill="#C8FF45" />
            <text x="64" y="182" fill="#F0F0F4" fontSize="8" fontFamily="monospace">
              ROUTE-B
            </text>
          </g>
        </svg>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[8.5px] uppercase tracking-[0.14em] text-[#F0F0F4]/62">
        <span className="flex items-center gap-3">
          <span className="text-[#FF725E]">● Priority</span>
          <span className="text-[#54DFFF]">● Dispatch</span>
          <span className="text-[#B18CFF]">● Node</span>
        </span>
        <span>Illustrative network</span>
      </div>
    </div>
  )
}

function SentimentMotif() {
  return (
    <div className="archive-motif relative overflow-hidden border border-[#B18CFF]/32 bg-[#120F24]/92 p-4 md:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[9px] uppercase tracking-[0.16em]">
        <span className="text-[#B18CFF]">Text → Emotion Spectrum</span>
        <span className="text-[#54DFFF]">DOI: 10.48175/IJARSCT-22490</span>
      </div>

      {/* Expressive typographic sentiment fragments */}
      <div className="mt-4 space-y-2.5">
        {sentimentFragments.map((item) => (
          <div
            key={item.text}
            className="border border-[#F0F0F4]/10 bg-[#09090F]/75 px-3 py-2"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="font-display text-xs font-medium italic text-[#F0F0F4] md:text-sm">
                &ldquo;{item.text}&rdquo;
              </span>
              <span
                className="shrink-0 font-mono text-[8.5px] font-semibold uppercase tracking-[0.18em]"
                style={{ color: item.color }}
              >
                {item.label}
              </span>
            </div>
            <div className="mt-2 h-1 w-full overflow-hidden bg-white/[0.06]" aria-hidden="true">
              <div
                className="h-full transition-[width] duration-700"
                style={{
                  width: item.width,
                  background: `linear-gradient(90deg, rgba(134,92,255,0.45), ${item.color})`,
                }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Continuous emotion spectrum bar */}
      <div className="mt-4">
        <div
          className="archive-spectrum h-2 w-full rounded-full"
          aria-hidden="true"
        />
        <div className="mt-2 flex justify-between font-mono text-[8.5px] uppercase tracking-[0.16em]">
          <span className="text-[#FF725E]">Negative</span>
          <span className="text-[#B18CFF]">Neutral</span>
          <span className="text-[#C8FF45]">Positive</span>
        </div>
      </div>

      <p className="mt-3 font-mono text-[8.5px] uppercase tracking-[0.14em] text-[#F0F0F4]/55">
        Illustrative motif — not dataset output or accuracy scores
      </p>
    </div>
  )
}

function PlagiarismMotif() {
  return (
    <div className="archive-motif relative overflow-hidden border border-[#54DFFF]/30 bg-[#0E1120]/94 p-4 md:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[9px] uppercase tracking-[0.16em]">
        <span className="text-[#54DFFF]">Layered Fragment Comparison</span>
        <span className="text-[#B18CFF]">ML Study</span>
      </div>

      <div className="relative mt-4 grid grid-cols-[1fr_28px_1fr] items-stretch gap-1">
        {/* Document Layer A */}
        <div className="border border-[#54DFFF]/26 bg-[#09090F]/90 p-3">
          <p className="mb-2 border-b border-[#F0F0F4]/10 pb-1.5 font-mono text-[8.5px] uppercase tracking-[0.16em] text-[#54DFFF]">
            Doc A
          </p>
          <div className="space-y-2" aria-hidden="true">
            {abstractBlockA.map((row, idx) => (
              <div
                key={`a-${idx}`}
                className={cn(
                  'h-2 rounded-[1px]',
                  row.match
                    ? 'bg-gradient-to-r from-[#54DFFF]/75 to-[#865CFF]/65'
                    : 'bg-[#F0F0F4]/14',
                )}
                style={{ width: row.w }}
              />
            ))}
          </div>
        </div>

        {/* SVG similarity bridges between aligned structure bars */}
        <svg
          viewBox="0 0 28 118"
          preserveAspectRatio="none"
          className="h-full w-full"
          aria-hidden="true"
        >
          <g fill="none" strokeWidth="1.2" strokeDasharray="3 3" className="archive-route-flow">
            <line x1="0" y1="36" x2="28" y2="36" stroke="#C8FF45" />
            <line x1="0" y1="52" x2="28" y2="52" stroke="#54DFFF" />
            <line x1="0" y1="68" x2="28" y2="68" stroke="#B18CFF" />
            <line x1="0" y1="98" x2="28" y2="98" stroke="#C8FF45" />
          </g>
        </svg>

        {/* Document Layer B */}
        <div className="border border-[#865CFF]/28 bg-[#09090F]/90 p-3">
          <p className="mb-2 border-b border-[#F0F0F4]/10 pb-1.5 font-mono text-[8.5px] uppercase tracking-[0.16em] text-[#B18CFF]">
            Doc B
          </p>
          <div className="space-y-2" aria-hidden="true">
            {abstractBlockB.map((row, idx) => (
              <div
                key={`b-${idx}`}
                className={cn(
                  'h-2 rounded-[1px]',
                  row.match
                    ? 'bg-gradient-to-r from-[#865CFF]/70 to-[#C8FF45]/60'
                    : 'bg-[#F0F0F4]/14',
                )}
                style={{ width: row.w }}
              />
            ))}
          </div>
        </div>
      </div>

      <p className="mt-3 font-mono text-[8.5px] uppercase tracking-[0.14em] text-[#F0F0F4]/55">
        Illustrative structural motif — no unverified algorithms or scores
      </p>
    </div>
  )
}

function ExhibitShell({
  id,
  accent,
  secondary,
  className,
  children,
}: {
  id: string
  accent: string
  secondary: string
  className?: string
  children: ReactNode
}) {
  const cardRef = useRef<HTMLElement | null>(null)
  const reduceMotion = useReducedMotion()

  const handlePointerMove = useCallback(
    (event: ReactPointerEvent<HTMLElement>) => {
      if (reduceMotion || event.pointerType !== 'mouse') return
      const el = cardRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const x = ((event.clientX - rect.left) / rect.width) * 100
      const y = ((event.clientY - rect.top) / rect.height) * 100
      el.style.setProperty('--spot-x', `${x.toFixed(1)}%`)
      el.style.setProperty('--spot-y', `${y.toFixed(1)}%`)
    },
    [reduceMotion],
  )

  return (
    <motion.article
      ref={cardRef}
      id={id}
      onPointerMove={handlePointerMove}
      initial={reduceMotion ? undefined : { opacity: 0, y: 26 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      style={
        {
          '--exhibit-accent': accent,
          '--exhibit-secondary': secondary,
        } as React.CSSProperties
      }
      className={cn('archive-exhibit relative isolate overflow-hidden p-5 sm:p-7 md:p-9', className)}
    >
      <div className="archive-exhibit-glow pointer-events-none" aria-hidden="true" />
      <div className="relative z-10">{children}</div>
    </motion.article>
  )
}

function renderMotif(motif: ArchiveProject['motif']) {
  switch (motif) {
    case 'pashunet':
      return <PashuNetMotif />
    case 'emergency':
      return <EmergencyMotif />
    case 'sentiment':
      return <SentimentMotif />
    case 'plagiarism':
      return <PlagiarismMotif />
  }
}

export function Experiments() {
  const [filter, setFilter] = useState<ArchiveFilter>('all')
  const reduceMotion = useReducedMotion()

  const visibleProjects =
    filter === 'all'
      ? archiveProjects
      : archiveProjects.filter((project) => project.group === filter)

  return (
    <section
      id="experiments"
      data-world="archive"
      data-header-theme="dark"
      aria-labelledby="experiments-title"
      className="world relative overflow-hidden border-t border-[#865CFF]/24"
    >
      {/* Atmospheric ultraviolet light field, halftone grain & scanlines */}
      <div className="archive-stage pointer-events-none absolute inset-0" aria-hidden="true">
        <span className="archive-orb archive-orb--violet" />
        <span className="archive-orb archive-orb--lime" />
        <span className="archive-orb archive-orb--cyan" />
        <span className="archive-grain" />
      </div>

      <div className="shell relative z-10 py-24 md:py-32">
        {/* Cinematic Exhibition Opening */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <ChapterMark index="04B" label="Experimental Archive" className="text-[#B18CFF]" />
          <span className="font-mono text-[9.5px] uppercase tracking-[0.22em] text-[#F0F0F4]/60">
            Second Exhibition · 04 Works
          </span>
        </div>

        <div className="relative mt-6 grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <motion.h2
              id="experiments-title"
              initial={reduceMotion ? undefined : { opacity: 0, y: 20 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="archive-headline font-display text-[clamp(2.35rem,6vw,5.4rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.045em]"
              data-text="BEYOND THE SPOTLIGHT"
            >
              Beyond
              <br />
              <span className="archive-gradient-text">the Spotlight</span>
            </motion.h2>
          </div>

          <div className="lg:col-span-4 lg:pb-2">
            <p className="border-l-2 border-[#C8FF45]/75 pl-4 text-sm leading-relaxed text-[#F0F0F4]/78 md:text-[15px]">
              Beyond the four flagship case studies sits a separate experimental exhibition —
              hackathon proposals, interactive prototypes, academic systems, and research-linked
              builds exploring a wider range of problems.
            </p>
          </div>
        </div>

        {/* Filter Controls & Magnetic Quick-Jump Index */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-y border-[#865CFF]/24 py-4">
          <div
            className="flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Filter secondary project archive"
          >
            {filterOptions.map((option) => (
              <button
                key={option.id}
                type="button"
                aria-pressed={filter === option.id}
                onClick={() => setFilter(option.id)}
                className="archive-filter inline-flex items-center gap-2 px-3.5 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.14em]"
              >
                <span>{option.label}</span>
                <span className="opacity-65">{option.count}</span>
              </button>
            ))}
          </div>

          <nav
            aria-label="Jump to archive exhibit"
            className="hidden flex-wrap items-center gap-3 lg:flex"
          >
            {visibleProjects.map((project, idx) => (
              <a
                key={project.id}
                href={`#exhibit-${project.id}`}
                className="group inline-flex items-center gap-1.5 font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#F0F0F4]/62 transition-colors hover:text-[#F0F0F4]"
              >
                <span
                  className="size-1.5 rounded-full transition-transform group-hover:scale-125"
                  style={{ backgroundColor: accentMap[project.motif].hex }}
                  aria-hidden="true"
                />
                <span>0{idx + 1}</span>
                <span className="hidden xl:inline">{project.title.split(' ')[0]}</span>
              </a>
            ))}
          </nav>
        </div>

        {/* Staggered Asymmetrical Exhibition Gallery */}
        <div className="mt-12 space-y-8 md:space-y-12">
          {visibleProjects.map((project, index) => {
            const palette = accentMap[project.motif]
            const reversed = index % 2 === 1
            const displayIndex = String(
              archiveProjects.findIndex((item) => item.id === project.id) + 1,
            ).padStart(2, '0')

            return (
              <ExhibitShell
                key={project.id}
                id={`exhibit-${project.id}`}
                accent={palette.hex}
                secondary={palette.secondary}
                className={cn(
                  project.id === 'emergency' && 'lg:ml-10',
                  project.id === 'plagiarism' && 'lg:mr-10',
                )}
              >
                <div
                  className={cn(
                    'grid gap-7 lg:items-center lg:gap-10',
                    project.id === 'cattle'
                      ? 'lg:grid-cols-[1.22fr_1fr]'
                      : project.id === 'emergency'
                        ? 'lg:grid-cols-[1.08fr_1fr]'
                        : project.id === 'sentiment'
                          ? 'lg:grid-cols-[1fr_1fr]'
                          : 'lg:grid-cols-[0.95fr_1.1fr]',
                  )}
                >
                  {/* Editorial Copy Column */}
                  <div className={cn('min-w-0', reversed && 'lg:order-2')}>
                    <div className="flex flex-wrap items-center gap-3">
                      <span
                        className="font-display text-2xl font-extrabold leading-none tracking-[-0.04em] opacity-90 md:text-3xl"
                        style={{ color: palette.hex }}
                      >
                        {displayIndex}
                      </span>
                      <span
                        className="border px-2.5 py-1 font-mono text-[9px] font-semibold uppercase tracking-[0.16em]"
                        style={{
                          borderColor: palette.border,
                          backgroundColor: palette.softBg,
                          color: palette.hex,
                        }}
                      >
                        {project.statusLabel}
                      </span>
                    </div>

                    <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-[#F0F0F4]/60">
                      {project.category}
                    </p>

                    <h3 className="mt-2 font-display text-[clamp(1.7rem,3vw,2.65rem)] font-bold leading-[1.02] tracking-[-0.03em] text-[#F0F0F4]">
                      {project.title}
                      {project.subtitle && (
                        <span
                          className="mt-1.5 block font-sans text-base font-medium tracking-normal md:text-lg"
                          style={{ color: palette.hex }}
                        >
                          {project.subtitle}
                        </span>
                      )}
                    </h3>

                    {project.technology && (
                      <p
                        className="mt-2.5 font-mono text-[10px] uppercase tracking-[0.18em]"
                        style={{ color: palette.hex }}
                      >
                        {project.technology}
                      </p>
                    )}

                    <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#F0F0F4]/80 md:text-[15px]">
                      {project.description}
                    </p>

                    {project.tags && (
                      <ul className="mt-5 flex flex-wrap gap-1.5" aria-label={`${project.title} capabilities`}>
                        {project.tags.map((tag) => (
                          <li
                            key={tag}
                            className="border border-[#F0F0F4]/16 bg-[#09090F]/70 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-[#F0F0F4]/78"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                    )}

                    {project.note && (
                      <p
                        className="mt-4 border-l-2 pl-3 text-xs leading-relaxed text-[#F0F0F4]/72"
                        style={{ borderColor: palette.hex }}
                      >
                        {project.note}
                      </p>
                    )}

                    <div className="mt-5 flex flex-wrap items-center gap-3">
                      {project.links?.map((link, linkIdx) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={cn(
                            'inline-flex items-center gap-1.5 px-3.5 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] transition-[transform,opacity,filter] duration-200 hover:-translate-y-0.5 hover:brightness-115',
                            linkIdx === 1 ? 'text-[#09090F]' : 'border text-[#F0F0F4]',
                          )}
                          style={
                            linkIdx === 1
                              ? { backgroundColor: palette.hex }
                              : {
                                  borderColor: palette.border,
                                  backgroundColor: palette.softBg,
                                }
                          }
                        >
                          {link.label}
                          <ArrowUpRight className="size-3.5" aria-hidden="true" />
                          <span className="sr-only">(opens in a new tab)</span>
                        </a>
                      ))}

                      {project.linkedPaper && (
                        <a
                          href="#research"
                          className="inline-flex items-center gap-2 border px-3.5 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#F0F0F4] transition-[transform,filter] duration-200 hover:-translate-y-0.5 hover:brightness-125"
                          style={{
                            borderColor: palette.border,
                            backgroundColor: palette.softBg,
                          }}
                        >
                          Read the related paper
                          <span aria-hidden="true">↓</span>
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Custom Visual Motif Column */}
                  <div className={cn('min-w-0', reversed && 'lg:order-1')}>
                    {renderMotif(project.motif)}
                  </div>
                </div>
              </ExhibitShell>
            )
          })}
        </div>
      </div>
    </section>
  )
}
