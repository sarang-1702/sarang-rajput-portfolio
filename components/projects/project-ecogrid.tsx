'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { ecogrid, type FeaturedProject } from '@/lib/portfolio-data'

type LayerKey = 'site' | 'renewable' | 'climate'

const layerMeta: {
  id: LayerKey
  label: string
  color: string
  pinLeft: string
  pinTop: string
  align: 'left' | 'right'
  pinLabel: string
}[] = [
  {
    id: 'site',
    label: 'Site',
    color: '#D9CBA9',
    pinLeft: '24%',
    pinTop: '34%',
    align: 'left',
    pinLabel: 'Site parcel (demo)',
  },
  {
    id: 'renewable',
    label: 'Renewable',
    color: '#B7C982',
    pinLeft: '65%',
    pinTop: '54%',
    align: 'right',
    pinLabel: 'Planning zone (demo)',
  },
  {
    id: 'climate',
    label: 'Climate',
    color: '#38C6B0',
    pinLeft: '39%',
    pinTop: '74%',
    align: 'left',
    pinLabel: 'Climate layer (demo)',
  },
]

const inputStreams = [
  { label: 'Environmental Data', note: 'Structured ecological context', dot: '#38C6B0' },
  { label: 'Climate & Weather', note: 'Regional atmospheric inputs', dot: '#B7C982' },
  { label: 'Geographic Context', note: 'Site-level terrain boundaries', dot: '#D9CBA9' },
  { label: 'Infrastructure', note: 'Urban planning constraints', dot: '#829B91' },
]

const optimizationOutputs = [
  {
    tag: '01 · Planning',
    title: 'AI-Assisted Recommendations',
    note: 'Qualitative guidance synthesized from combined spatial and climate context.',
  },
  {
    tag: '02 · Analysis',
    title: 'Feasibility Assessment',
    note: 'Structured site review oriented toward urban climate and energy planning.',
  },
  {
    tag: '03 · Output',
    title: 'Planning Reports',
    note: 'Exportable summary records for downstream review and evaluation.',
  },
]

export function ProjectEcogrid({
  onOpenCaseStudy,
}: {
  onOpenCaseStudy?: (projectId: FeaturedProject['id']) => void
}) {
  const [visibleLayers, setVisibleLayers] = useState<Record<LayerKey, boolean>>({
    site: true,
    renewable: true,
    climate: true,
  })

  return (
    <article
      aria-labelledby="project-ecogrid"
      data-project="ecogrid"
      data-active="false"
      data-world="ecogrid"
      className="project-panel world relative isolate flex shrink-0 flex-col overflow-hidden"
    >
      <div className="ecogrid-stage pointer-events-none absolute inset-0" aria-hidden="true">
        <svg
          viewBox="0 0 1200 720"
          preserveAspectRatio="xMidYMid slice"
          className="ecogrid-contours absolute inset-0 h-full w-full"
        >
          <path
            d="M-60 540 C180 420, 340 600, 620 470 S980 280, 1260 360"
            fill="none"
            stroke="rgba(56,198,176,0.12)"
            strokeWidth="1"
          />
          <path
            d="M-60 610 C220 490, 410 660, 680 540 S1020 350, 1260 440"
            fill="none"
            stroke="rgba(183,201,130,0.1)"
            strokeWidth="1"
          />
          <path
            d="M-40 220 C260 140, 470 290, 760 170 S1060 90, 1240 160"
            fill="none"
            stroke="rgba(217,203,169,0.09)"
            strokeWidth="0.9"
            strokeDasharray="4 6"
          />
        </svg>
      </div>

      <span
        aria-hidden="true"
        className="eco-numeral pointer-events-none absolute left-6 top-16 select-none font-display font-extrabold leading-none lg:left-12 lg:top-14"
      >
        02
      </span>

      <div className="panel-body relative z-10 flex min-w-0 flex-1 flex-col justify-between px-6 pb-14 pt-24 md:px-10 lg:px-14 lg:pb-16 lg:pt-[82px]">
        {/* Observatory Masthead */}
        <div className="flex min-w-0 flex-wrap items-end justify-between gap-4 border-b border-[#829B91]/26 pb-3">
          <div className="min-w-0">
            <p className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-[#38C6B0]">
              02 / Earth Intelligence Observatory · {ecogrid.status}
            </p>
            <div className="mt-1.5 flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <h3
                id="project-ecogrid"
                className="font-display text-[clamp(1.85rem,3.4vw,3.1rem)] font-extrabold uppercase leading-none tracking-[-0.045em] text-[#E8F0E9]"
              >
                EcoGrid <span className="text-[#38C6B0]">AI</span>
              </h3>
              <span className="hidden text-xs text-[#829B91] xl:inline">
                {ecogrid.tagline}
              </span>
            </div>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2">
            <a
              href={ecogrid.link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-[#38C6B0] px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#071B18] transition-colors hover:bg-[#B7C982]"
            >
              {ecogrid.link.label}
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
            <button
              type="button"
              onClick={() => onOpenCaseStudy?.('ecogrid')}
              className="inline-flex items-center gap-1.5 border border-[#829B91]/40 bg-[#10332E]/75 px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#E8F0E9] transition-colors hover:border-[#38C6B0] hover:text-[#38C6B0]"
            >
              Case study <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Connected 3-Layer Asymmetric Observatory Matrix */}
        <div className="my-auto grid min-w-0 gap-3.5 py-3 lg:grid-cols-[0.78fr_1.72fr_0.86fr] lg:items-stretch">
          {/* Layer 01 — Environmental Inputs */}
          <div className="eco-panel flex min-w-0 flex-col justify-between border border-[#829B91]/26 bg-[#10332E]/72 p-3.5">
            <div>
              <div className="flex items-center justify-between border-b border-[#829B91]/22 pb-2">
                <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#B7C982]">
                  01 · Inputs
                </span>
                <span className="font-mono text-[8.5px] uppercase tracking-[0.14em] text-[#829B91]">
                  Sources
                </span>
              </div>
              <p className="mt-2.5 text-[11px] leading-relaxed text-[#E8F0E9]/85">
                Environmental context combined with geographic and weather records before spatial
                analysis.
              </p>

              <ul className="mt-3 space-y-2 border-t border-[#829B91]/20 pt-2.5">
                {inputStreams.map((stream) => (
                  <li key={stream.label} className="flex items-start gap-2 min-w-0">
                    <span
                      className="mt-1.5 size-1.5 shrink-0 rounded-full"
                      style={{ backgroundColor: stream.dot }}
                      aria-hidden="true"
                    />
                    <span className="min-w-0">
                      <span className="block truncate text-[11px] font-medium text-[#E8F0E9]">
                        {stream.label}
                      </span>
                      <span className="block truncate text-[9.5px] text-[#829B91]">
                        {stream.note}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-3 flex items-center justify-between border-t border-[#829B91]/20 pt-2 font-mono text-[8.5px] uppercase tracking-[0.14em] text-[#38C6B0]">
              <span>Feeds Layer 02</span>
              <span aria-hidden="true">→</span>
            </div>
          </div>

          {/* Layer 02 — Dominant Geospatial Intelligence Terrain Viewport */}
          <figure className="ecogrid-frame relative flex min-w-0 flex-col justify-between overflow-hidden border border-[#38C6B0]/35 bg-[#071B18]">
            <div className="relative min-w-0 flex-1 overflow-hidden">
              <Image
                src="/images/ecogrid-terrain.webp"
                alt="Satellite-style view of a coastal city with farmland and hills — an illustrative geospatial visual for EcoGrid AI."
                width={1344}
                height={756}
                sizes="(min-width: 1024px) 50vw, 100vw"
                loading="lazy"
                decoding="async"
                className="h-full max-h-[340px] w-full object-cover brightness-[0.88] contrast-[1.06] xl:max-h-[390px]"
              />

              {/* Geospatial grid + toggleable zone polygons */}
              <svg
                viewBox="0 0 1000 560"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                <line x1="250" y1="0" x2="250" y2="560" stroke="rgba(232,240,233,0.12)" strokeWidth="1" />
                <line x1="500" y1="0" x2="500" y2="560" stroke="rgba(232,240,233,0.12)" strokeWidth="1" />
                <line x1="750" y1="0" x2="750" y2="560" stroke="rgba(232,240,233,0.12)" strokeWidth="1" />
                <line x1="0" y1="186" x2="1000" y2="186" stroke="rgba(232,240,233,0.11)" strokeWidth="1" />
                <line x1="0" y1="373" x2="1000" y2="373" stroke="rgba(232,240,233,0.11)" strokeWidth="1" />

                {/* Connecting analytical arc */}
                <path
                  d="M240 190 Q450 280 650 302 T390 414"
                  fill="none"
                  stroke="rgba(56,198,176,0.45)"
                  strokeWidth="1.2"
                  strokeDasharray="4 4"
                />

                {visibleLayers.site && (
                  <polygon
                    points="155,120 330,105 360,245 190,260"
                    fill="rgba(217,203,169,0.1)"
                    stroke="#D9CBA9"
                    strokeWidth="1.5"
                    strokeDasharray="6 4"
                  />
                )}
                {visibleLayers.renewable && (
                  <polygon
                    points="545,195 760,185 785,355 565,365"
                    fill="rgba(183,201,130,0.13)"
                    stroke="#B7C982"
                    strokeWidth="1.5"
                  />
                )}
                {visibleLayers.climate && (
                  <ellipse
                    cx="390"
                    cy="414"
                    rx="150"
                    ry="62"
                    fill="rgba(56,198,176,0.1)"
                    stroke="#38C6B0"
                    strokeWidth="1.3"
                    strokeDasharray="3 4"
                  />
                )}
              </svg>

              {/* Layer controls — inset-x-9 clears corner brackets cleanly */}
              <div
                className="absolute inset-x-9 top-2.5 z-10 flex flex-wrap items-center justify-center gap-1.5"
                role="group"
                aria-label="Toggle geospatial intelligence layers"
              >
                {layerMeta.map((layer) => (
                  <button
                    key={layer.id}
                    type="button"
                    aria-pressed={visibleLayers[layer.id]}
                    onClick={() =>
                      setVisibleLayers((current) => ({
                        ...current,
                        [layer.id]: !current[layer.id],
                      }))
                    }
                    className="ecogrid-layer-toggle bg-[#071B18]/88 px-2.5 py-1 font-mono text-[8.5px] font-semibold uppercase tracking-[0.12em] backdrop-blur-sm sm:text-[9px]"
                  >
                    {layer.label}
                  </button>
                ))}
              </div>

              <div className="ecogrid-scan" aria-hidden="true" />

              {/* Corner reticle + markers */}
              <div className="pointer-events-none absolute inset-0" aria-hidden="true">
                <span className="absolute left-3 top-3 size-4 border-l border-t border-[#38C6B0]/70" />
                <span className="absolute right-3 top-3 size-4 border-r border-t border-[#38C6B0]/70" />
                <span className="absolute bottom-3 left-3 size-4 border-b border-l border-[#38C6B0]/70" />
                <span className="absolute bottom-3 right-3 size-4 border-b border-r border-[#38C6B0]/70" />

                {layerMeta.map((layer) => (
                  <div
                    key={layer.id}
                    className="absolute"
                    hidden={!visibleLayers[layer.id]}
                    style={{ left: layer.pinLeft, top: layer.pinTop }}
                  >
                    <span
                      className="ecogrid-pin block -translate-x-1/2 -translate-y-1/2"
                      style={{ backgroundColor: layer.color }}
                    />
                    <span
                      className={`absolute top-1/2 hidden -translate-y-1/2 whitespace-nowrap border border-[#829B91]/40 bg-[#071B18]/90 px-2 py-0.5 font-mono text-[8.5px] uppercase tracking-[0.12em] text-[#E8F0E9] sm:block ${
                        layer.align === 'right' ? 'right-3' : 'left-3'
                      }`}
                    >
                      {layer.pinLabel}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-[#829B91]/24 bg-[#0A2420] px-3.5 py-2 font-mono text-[8.5px] uppercase tracking-[0.14em] text-[#829B91]">
              <span className="text-[#38C6B0]">02 · Geospatial Intelligence</span>
              <span>Illustrative terrain overlay · Demo coordinates</span>
            </figcaption>
          </figure>

          {/* Layer 03 — Optimization Engine */}
          <div className="eco-panel flex min-w-0 flex-col justify-between border border-[#829B91]/26 bg-[#10332E]/72 p-3.5">
            <div>
              <div className="flex items-center justify-between border-b border-[#829B91]/22 pb-2">
                <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#38C6B0]">
                  03 · Optimization
                </span>
                <span className="font-mono text-[8.5px] uppercase tracking-[0.14em] text-[#D9CBA9]">
                  Outputs
                </span>
              </div>

              <ul className="mt-3 space-y-2.5">
                {optimizationOutputs.map((out) => (
                  <li key={out.tag} className="border-l border-[#38C6B0]/55 pl-2.5">
                    <span className="block font-mono text-[8.5px] uppercase tracking-[0.14em] text-[#B7C982]">
                      {out.tag}
                    </span>
                    <span className="mt-0.5 block text-[11px] font-semibold text-[#E8F0E9]">
                      {out.title}
                    </span>
                    <span className="mt-0.5 block text-[10px] leading-snug text-[#829B91]">
                      {out.note}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-3 flex items-center justify-between border-t border-[#829B91]/20 pt-2 font-mono text-[8.5px] uppercase tracking-[0.14em] text-[#D9CBA9]">
              <span>Demo concept outputs</span>
              <span>Prototype</span>
            </div>
          </div>
        </div>

        {/* Bottom Integrated Workflow Rail */}
        <div className="flex min-w-0 flex-wrap items-center justify-between gap-2 border-t border-[#829B91]/26 pt-2.5 font-mono text-[9px] uppercase tracking-[0.15em] text-[#829B91]">
          <span className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[#E8F0E9]/85">
            <span className="text-[#B7C982]">01 Environmental Inputs</span>
            <span className="text-[#38C6B0]" aria-hidden="true">→</span>
            <span className="text-[#38C6B0]">02 Geospatial Intelligence</span>
            <span className="text-[#38C6B0]" aria-hidden="true">→</span>
            <span className="text-[#D9CBA9]">03 Optimization Engine</span>
          </span>
          <span>Working prototype · No live telemetry or validated impact claimed</span>
        </div>
      </div>
    </article>
  )
}
