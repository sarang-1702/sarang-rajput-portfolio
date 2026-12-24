'use client'

import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { khelyug, type FeaturedProject } from '@/lib/portfolio-data'
import { ScoreboardConcept } from './scoreboard-concept'

// Illustrative tactical/field activity markers inside the arena oval (demo).
const fieldMarkers = [
  { x: 150, y: 84, label: 'Bowler', tone: 'amber' as const },
  { x: 150, y: 120, label: 'Batter', tone: 'lime' as const },
  { x: 96, y: 72, label: 'Cover', tone: 'white' as const },
  { x: 204, y: 76, label: 'Mid-off', tone: 'white' as const },
  { x: 196, y: 142, label: 'Mid-on', tone: 'white' as const },
  { x: 108, y: 140, label: 'Fine leg', tone: 'white' as const },
  { x: 52, y: 108, label: 'Deep', tone: 'lime' as const },
  { x: 248, y: 104, label: 'Deep', tone: 'white' as const },
]

const demoEvents = [
  { over: '17.4', tag: 'W', text: 'Wicket · caught deep', tone: 'amber' as const },
  { over: '18.2', tag: '4', text: 'Boundary · cover drive', tone: 'lime' as const },
  { over: '18.5', tag: '6', text: 'Six · long-on', tone: 'white' as const },
]

const facilitySnapshot = [
  { label: 'Main Oval', state: 'Live · Slot 18–22', active: true },
  { label: 'Practice Nets', state: '3/4 Occupied', active: false },
  { label: 'Floodlights', state: 'Mode A · Full', active: true },
]

export function ProjectKhelyug({
  onOpenCaseStudy,
}: {
  onOpenCaseStudy?: (projectId: FeaturedProject['id']) => void
}) {
  const [activeModule, setActiveModule] = useState(2)

  return (
    <article
      aria-labelledby="project-khelyug"
      data-project="khelyug"
      data-active="false"
      data-world="khelyug"
      className="project-panel world relative isolate flex shrink-0 flex-col overflow-hidden"
    >
      <div className="khelyug-stage pointer-events-none absolute inset-0" aria-hidden="true">
        <span className="arena-beam arena-beam--left" />
        <span className="arena-beam arena-beam--right" />
        <span className="arena-pitch-rings" />
      </div>

      <span
        aria-hidden="true"
        className="khelyug-numeral pointer-events-none absolute right-6 top-16 select-none font-display font-extrabold leading-none lg:right-12 lg:top-14"
      >
        01
      </span>

      <div className="panel-body relative z-10 flex min-w-0 flex-1 flex-col justify-between px-6 pb-14 pt-24 md:px-10 lg:px-14 lg:pb-16 lg:pt-[84px]">
        {/* Compact Arena Broadcast Masthead */}
        <div className="flex min-w-0 flex-wrap items-end justify-between gap-x-4 gap-y-2 border-b border-[var(--world-line)] pb-3">
          <div className="flex min-w-0 flex-wrap items-baseline gap-x-4 gap-y-1">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#C2D68A]">
              01 / Sports Operations Arena
            </span>
            <h3
              id="project-khelyug"
              className="font-display text-[clamp(1.85rem,3.4vw,3.1rem)] font-extrabold uppercase leading-none tracking-[-0.045em] text-[#EDF0E9]"
            >
              Khelyug
            </h3>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#89949B]">
              The Sports OS
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#89949B] sm:inline-flex">
              <span className="khelyug-live size-1.5 rounded-full bg-[#C2D68A]" aria-hidden="true" />
              Active development
            </span>
            <button
              type="button"
              onClick={() => onOpenCaseStudy?.('khelyug')}
              className="inline-flex items-center gap-1.5 border border-[#78966A]/65 bg-[#1D252B]/88 px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#EDF0E9] transition-[transform,background-color,border-color,color] duration-200 hover:-translate-y-0.5 hover:border-[#C2D68A] hover:bg-[#78966A]/22 hover:text-[#C2D68A]"
            >
              Open case study <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Asymmetric Foreground Stage: Dominant Scoreboard (left) + Tactical Oval & Facility Ops (right) */}
        <div className="my-auto grid min-w-0 gap-3.5 py-3.5 lg:grid-cols-[1.45fr_1fr] lg:items-stretch lg:gap-4">
          {/* Focal Point: Broadcast Scoreboard */}
          <div className="relative min-w-0">
            <div className="khelyug-halo pointer-events-none" aria-hidden="true" />
            <div className="relative z-10 h-full">
              <ScoreboardConcept />
            </div>
          </div>

          {/* Right Column: Tactical Arena View + Compact Facility Operations Telemetry */}
          <div className="flex min-w-0 flex-col justify-between gap-2.5 overflow-hidden border border-[var(--world-line)] bg-[#141A1F]/94 p-3.5">
            <div className="flex items-center justify-between gap-2 border-b border-[var(--world-line)] pb-2">
              <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#C2D68A]">
                Arena Tactical View
              </span>
              <span className="font-mono text-[8.5px] uppercase tracking-[0.14em] text-[#89949B]">
                Cricket-first · Demo
              </span>
            </div>

            <svg
              viewBox="0 0 300 198"
              className="h-auto max-h-[154px] w-full"
              role="img"
              aria-label="Illustrative arena field diagram showing boundary oval, center pitch strip, and activity markers"
            >
              {/* Outfield turf tint (very restrained) + boundary oval */}
              <ellipse
                cx="150"
                cy="99"
                rx="134"
                ry="85"
                fill="rgba(120,150,106,0.08)"
                stroke="rgba(120,150,106,0.55)"
                strokeWidth="1.2"
              />
              {/* Inner 30-yard circle */}
              <ellipse
                cx="150"
                cy="99"
                rx="76"
                ry="48"
                fill="rgba(120,150,106,0.05)"
                stroke="rgba(194,214,138,0.42)"
                strokeWidth="1"
                strokeDasharray="4 4"
              />
              {/* Field quadrant hairlines */}
              <line x1="16" y1="99" x2="284" y2="99" stroke="rgba(137,148,155,0.16)" strokeWidth="0.75" />
              <line x1="150" y1="14" x2="150" y2="184" stroke="rgba(137,148,155,0.12)" strokeWidth="0.75" />
              {/* Center pitch strip & creases */}
              <rect
                x="140"
                y="76"
                width="20"
                height="46"
                fill="rgba(213,164,93,0.18)"
                stroke="rgba(213,164,93,0.72)"
                strokeWidth="1"
              />
              <line x1="134" y1="82" x2="166" y2="82" stroke="#EDF0E9" strokeWidth="0.95" />
              <line x1="134" y1="116" x2="166" y2="116" stroke="#EDF0E9" strokeWidth="0.95" />
              {/* Shot trajectory arc */}
              <path
                d="M150 114 Q110 66 52 108"
                fill="none"
                stroke="#C2D68A"
                strokeOpacity="0.82"
                strokeWidth="1.3"
                strokeDasharray="3 3"
              />
              {/* Field markers */}
              {fieldMarkers.map((marker, idx) => {
                const fill =
                  marker.tone === 'amber'
                    ? '#D5A45D'
                    : marker.tone === 'lime'
                      ? '#C2D68A'
                      : '#EDF0E9'
                return (
                  <circle
                    key={`${marker.label}-${idx}`}
                    cx={marker.x}
                    cy={marker.y}
                    r={marker.tone === 'white' ? 2.7 : 3.9}
                    fill={fill}
                    fillOpacity={marker.tone === 'white' ? 0.78 : 0.96}
                  />
                )
              })}
            </svg>

            {/* Match Activity Timeline */}
            <div className="grid grid-cols-3 gap-1.5 border-t border-[var(--world-line)] pt-2">
              {demoEvents.map((evt) => (
                <div key={evt.over} className="min-w-0 border border-[#89949B]/18 bg-[#1D252B]/72 px-2 py-1.5">
                  <div className="flex items-center justify-between font-mono text-[8.5px]">
                    <span className="text-[#89949B]">{evt.over}</span>
                    <span
                      className={
                        evt.tone === 'amber'
                          ? 'font-semibold text-[#D5A45D]'
                          : evt.tone === 'lime'
                            ? 'font-semibold text-[#C2D68A]'
                            : 'text-[#EDF0E9]'
                      }
                    >
                      {evt.tag}
                    </span>
                  </div>
                  <p className="mt-0.5 truncate text-[9px] text-[#EDF0E9]/82">{evt.text}</p>
                </div>
              ))}
            </div>

            {/* Secondary Facility Operations Strip */}
            <div className="border-t border-[var(--world-line)] pt-2">
              <div className="mb-1.5 flex items-center justify-between font-mono text-[8.5px] uppercase tracking-[0.15em]">
                <span className="text-[#78966A]">Facility Ops · Status</span>
                <span className="text-[#89949B]">Demo telemetry</span>
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                {facilitySnapshot.map((item) => (
                  <div
                    key={item.label}
                    className="min-w-0 border border-[#89949B]/16 bg-[#101418]/80 px-2 py-1"
                  >
                    <span className="flex items-center gap-1.5 truncate font-mono text-[8.5px] text-[#EDF0E9]">
                      <span
                        className={`size-1.5 shrink-0 rounded-full ${
                          item.active ? 'bg-[#C2D68A]' : 'bg-[#D5A45D]'
                        }`}
                        aria-hidden="true"
                      />
                      <span className="truncate">{item.label}</span>
                    </span>
                    <span className="mt-0.5 block truncate font-mono text-[8px] text-[#89949B]">
                      {item.state}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Unified 4-OS Sports Ecosystem Connected Rail */}
        <div className="min-w-0 border-t border-[var(--world-line)] pt-3">
          <div className="relative">
            {/* Subtle connecting bus line across the 4 modules */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-6 top-[18px] hidden h-px bg-gradient-to-r from-[#78966A]/65 via-[#89949B]/35 to-[#D5A45D]/55 md:block"
            />
            <div
              className="relative grid min-w-0 grid-cols-2 gap-x-4 gap-y-2 md:grid-cols-4"
              role="group"
              aria-label="Explore Khelyug operating modules"
            >
              {khelyug.modules.map((module, index) => {
                const selected = activeModule === index
                return (
                  <button
                    key={module.name}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setActiveModule(index)}
                    className={`khelyug-module group flex min-w-0 flex-col items-start py-1 text-left transition-opacity duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2D68A] ${
                      selected ? 'opacity-100' : 'opacity-65 hover:opacity-100'
                    }`}
                  >
                    <span className="flex items-center gap-2 bg-[#101418] pr-2">
                      <span
                        className={`size-2.5 rounded-full border transition-colors ${
                          selected
                            ? 'border-[#C2D68A] bg-[#C2D68A] shadow-[0_0_10px_rgba(194,214,138,0.5)]'
                            : 'border-[#89949B]/55 bg-[#101418] group-hover:border-[#78966A]'
                        }`}
                        aria-hidden="true"
                      />
                      <span
                        className={`font-mono text-[9px] uppercase tracking-[0.16em] ${
                          selected ? 'text-[#C2D68A]' : 'text-[#89949B]'
                        }`}
                      >
                        OS 0{index + 1}
                      </span>
                    </span>
                    <span className="mt-1.5 font-display text-[12px] font-semibold uppercase tracking-[0.04em] text-[#EDF0E9]">
                      {module.name}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--world-line)]/70 pt-2">
            <p className="min-w-0 text-xs leading-relaxed text-[#89949B]" aria-live="polite">
              <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#C2D68A]">
                {khelyug.modules[activeModule].name}:{' '}
              </span>
              {khelyug.modules[activeModule].description}
            </p>
            <span className="hidden font-mono text-[9px] uppercase tracking-[0.14em] text-[#89949B] xl:inline">
              {khelyug.tech.slice(0, 4).join(' · ')}
            </span>
          </div>
        </div>
      </div>
    </article>
  )
}
