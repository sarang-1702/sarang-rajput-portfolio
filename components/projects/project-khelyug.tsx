'use client'

import { useState } from 'react'
import { khelyug } from '@/lib/portfolio-data'
import { ScoreboardConcept } from './scoreboard-concept'

export function ProjectKhelyug() {
  const [activeModule, setActiveModule] = useState(2)

  return (
    <article
      aria-labelledby="project-khelyug"
      data-project="khelyug"
      data-active="false"
      data-world="khelyug"
      className="project-panel world relative isolate flex shrink-0 flex-col overflow-hidden"
    >
      <div className="khelyug-stage pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="panel-body relative z-10 flex flex-1 flex-col px-6 pb-14 pt-24 md:px-10 lg:px-14 lg:pt-[88px]">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <p className="eyebrow flex items-center gap-3">
            <span className="size-2 rotate-45 bg-[var(--world-accent)]" aria-hidden="true" />
            Project {khelyug.index} <span className="opacity-40">/</span> {khelyug.category}
          </p>
          <p className="eyebrow flex items-center gap-2">
            <span className="khelyug-live size-1.5 rounded-full bg-[var(--world-accent)]" />
            Active development
          </p>
        </div>

        <div className="mt-5 grid flex-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <h3
              id="project-khelyug"
              className="font-display text-[clamp(2.6rem,5.6vw,5.5rem)] font-extrabold uppercase leading-[0.85] tracking-[-0.045em] text-[var(--text-primary)]"
            >
              Khelyug
            </h3>
            <p className="mt-3 max-w-lg text-lg font-medium leading-snug text-[var(--copper-highlight)] md:text-xl">
              {khelyug.tagline}
            </p>
            <p className="panel-lead mt-3.5 max-w-xl text-sm leading-relaxed t-muted md:text-[0.95rem]">
              {khelyug.description}
            </p>

            <div
              className="mt-5 grid grid-cols-2 gap-px overflow-hidden border border-[var(--world-line)] bg-[var(--world-line)]"
              role="group"
              aria-label="Explore Khelyug operating modules"
            >
              {khelyug.modules.map((module, index) => (
                <button
                  key={module.name}
                  type="button"
                  aria-pressed={activeModule === index}
                  onClick={() => setActiveModule(index)}
                  className={`min-h-20 bg-[#111416]/95 p-3 text-left transition-colors duration-200 hover:bg-[#1a1e20] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--world-accent)] md:p-3.5 ${
                    activeModule === index
                      ? 'bg-[#1a1e20] shadow-[inset_0_0_0_1px_var(--world-accent)]'
                      : ''
                  }`}
                >
                  <p className="font-display text-[0.78rem] font-semibold uppercase tracking-[0.03em] md:text-sm">
                    {module.name}
                  </p>
                </button>
              ))}
            </div>
            <p className="mt-3 min-h-10 text-xs leading-relaxed t-muted" aria-live="polite">
              {khelyug.modules[activeModule].description}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[10px] uppercase tracking-[0.16em] t-muted">
              <span className="t-accent">Tech</span>
              {khelyug.tech.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <ScoreboardConcept />

            <div className="mt-5">
              <p className="eyebrow t-muted">Product concepts</p>
              <ul className="mt-2.5 grid gap-x-5 gap-y-1.5 xl:grid-cols-2">
                {khelyug.concepts.map((concept) => (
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
          </div>
        </div>
      </div>
    </article>
  )
}
