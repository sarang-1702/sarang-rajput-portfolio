'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { ecogrid } from '@/lib/portfolio-data'

const pins = [
  { layer: 'site', label: 'Site assessment', left: '24%', top: '36%', align: 'left' as const },
  { layer: 'renewable', label: 'Renewable potential', left: '63%', top: '58%', align: 'right' as const },
  { layer: 'climate', label: 'Climate context', left: '38%', top: '76%', align: 'left' as const },
]

export function ProjectEcogrid() {
  const [visibleLayers, setVisibleLayers] = useState<Record<string, boolean>>({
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
      <div className="ecogrid-stage pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="panel-body relative z-10 flex flex-1 flex-col px-6 pb-14 pt-24 md:px-10 lg:px-14 lg:pt-[88px]">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <p className="eyebrow flex items-center gap-3">
            <span className="size-2 rotate-45 bg-[var(--world-accent)]" aria-hidden="true" />
            Project {ecogrid.index} <span className="opacity-40">/</span> {ecogrid.category}
          </p>
          <p className="eyebrow flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-[var(--world-accent)]" aria-hidden="true" />
            {ecogrid.status}
          </p>
        </div>

        <div className="mt-5 grid flex-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="order-2 lg:order-1 lg:col-span-6">
            <figure className="ecogrid-frame relative overflow-hidden border border-[var(--world-line)]">
              <Image
                src="/images/ecogrid-terrain.png"
                alt="Satellite-style view of a coastal city with farmland and hills — an illustrative visual for EcoGrid AI."
                width={1344}
                height={756}
                sizes="(min-width: 1024px) 46vw, 100vw"
                className="h-auto w-full object-cover"
              />

              <div
                className="absolute left-3 top-3 z-10 flex flex-wrap items-center gap-1.5"
                role="group"
                aria-label="Toggle environmental visualization layers"
              >
                {[
                  { id: 'site', label: 'Site' },
                  { id: 'renewable', label: 'Renewable' },
                  { id: 'climate', label: 'Climate' },
                ].map((layer) => (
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
                    className="ecogrid-layer-toggle bg-[#111416]/90 px-2 py-1 text-[8px] font-semibold uppercase tracking-[0.12em] backdrop-blur-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--world-accent-2)] sm:text-[9px]"
                  >
                    {layer.label}
                  </button>
                ))}
              </div>

              <div className="ecogrid-scan" aria-hidden="true" />

              <div className="pointer-events-none absolute inset-0" aria-hidden="true">
                <span className="absolute left-3 top-3 size-4 border-l border-t border-[var(--world-accent-2)]/70" />
                <span className="absolute right-3 top-3 size-4 border-r border-t border-[var(--world-accent-2)]/70" />
                <span className="absolute bottom-12 left-3 size-4 border-b border-l border-[var(--world-accent-2)]/70" />
                <span className="absolute bottom-12 right-3 size-4 border-b border-r border-[var(--world-accent-2)]/70" />
                <span className="absolute inset-x-8 top-1/2 h-px bg-[var(--world-accent-2)]/20" />
                <span className="absolute inset-y-8 left-1/2 w-px bg-[var(--world-accent-2)]/20" />

                {pins.map((pin) => (
                  <div
                    key={pin.label}
                    className="absolute"
                    hidden={!visibleLayers[pin.layer]}
                    style={{ left: pin.left, top: pin.top }}
                  >
                    <span className="ecogrid-pin block -translate-x-1/2 -translate-y-1/2" />
                    <span
                      className={`absolute top-1/2 -translate-y-1/2 whitespace-nowrap border border-[var(--world-accent-2)]/30 bg-[#111416]/88 px-2 py-1 text-[9px] uppercase tracking-[0.14em] text-[var(--text-primary)] backdrop-blur-sm ${
                        pin.align === 'right' ? 'right-3' : 'left-3'
                      }`}
                    >
                      {pin.label}
                    </span>
                  </div>
                ))}
              </div>

              <figcaption className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 bg-gradient-to-t from-black/80 via-black/40 to-transparent px-4 pb-3 pt-10 text-[10px] uppercase tracking-[0.16em] text-[var(--text-primary)]">
                <span>Concept overlay — illustrative</span>
                <span className="hidden sm:inline">EcoGrid AI</span>
              </figcaption>
            </figure>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-6">
            <h3
              id="project-ecogrid"
              className="font-display text-[clamp(2.2rem,4.4vw,4.6rem)] font-extrabold uppercase leading-[0.88] tracking-[-0.045em] text-[var(--text-primary)]"
            >
              EcoGrid <span className="t-accent">AI</span>
            </h3>
            <p className="mt-3 max-w-lg text-lg font-medium leading-snug text-[var(--world-accent)] md:text-xl">
              {ecogrid.tagline}
            </p>
            <p className="panel-lead mt-3.5 max-w-xl text-sm leading-relaxed t-muted md:text-[0.95rem]">
              {ecogrid.description}
            </p>

            <div className="mt-5">
              <p className="eyebrow t-muted">Inside the prototype</p>
              <ul className="mt-2.5 grid gap-x-6 gap-y-2 sm:grid-cols-2">
                {ecogrid.concepts.map((concept) => (
                  <li key={concept} className="flex gap-2.5 text-xs leading-relaxed t-muted">
                    <span
                      className="mt-[7px] size-1 shrink-0 rotate-45 bg-[var(--world-accent)]"
                      aria-hidden="true"
                    />
                    {concept}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <a
                href={ecogrid.link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[var(--world-accent)] px-5 py-3 text-[13px] font-semibold tracking-[0.02em] text-[var(--obsidian)] transition-[transform,filter] duration-200 hover:-translate-y-0.5 hover:brightness-110"
              >
                {ecogrid.link.label}
                <ArrowUpRight className="size-4" aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
              <span className="text-xs t-muted">Working prototype · live demo</span>
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}
