'use client'

import { ArrowUpRight } from 'lucide-react'
import { labtrack, type FeaturedProject } from '@/lib/portfolio-data'
import { LabTrackWorkbench } from './labtrack-workbench'

export function ProjectLabtrack({
  onOpenCaseStudy,
}: {
  onOpenCaseStudy?: (projectId: FeaturedProject['id']) => void
}) {
  return (
    <article
      aria-labelledby="project-labtrack"
      data-project="labtrack"
      data-active="false"
      data-world="labtrack"
      className="project-panel world relative isolate flex shrink-0 flex-col overflow-hidden"
    >
      <div className="labtrack-stage pointer-events-none absolute inset-0" aria-hidden="true">
        {/* Subtle drafting-ledger line numbers gutter marking academic workbench environment */}
        <div className="labtrack-gutter hidden font-mono text-[9.5px] leading-[2.4] text-[#8C9AA5]/40 lg:flex lg:flex-col">
          {Array.from({ length: 18 }, (_, i) => (
            <span key={i}>{String(i + 1).padStart(2, '0')}</span>
          ))}
        </div>
      </div>

      <span
        aria-hidden="true"
        className="labtrack-numeral pointer-events-none absolute right-6 top-16 select-none font-display font-extrabold leading-none lg:right-12 lg:top-14"
      >
        04
      </span>

      <div className="panel-body relative z-10 flex min-w-0 flex-1 flex-col justify-between px-6 pb-14 pt-24 md:px-10 lg:px-14 lg:pb-16 lg:pt-[84px]">
        <div className="flex min-w-0 flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-[var(--world-line)] pb-3">
          <p className="eyebrow flex items-center gap-3 text-[#E8E5DC]">
            <span className="size-1.5 bg-[#6478B8]" aria-hidden="true" />
            Installation {labtrack.index} <span className="text-[#8C9AA5]/50">/</span> Precision
            Evaluation Workbench
          </p>
          <p className="eyebrow flex items-center gap-2 text-[#65B8A7]">
            <span className="size-1.5 rounded-full bg-[#65B8A7]" aria-hidden="true" />
            {labtrack.status}
          </p>
        </div>

        {/* Distinct reversed 7/5 layout: workbench monolith left, editorial spec right */}
        <div className="my-auto grid min-w-0 items-center gap-6 py-4 lg:grid-cols-12 lg:gap-9">
          <div className="order-2 min-w-0 lg:order-1 lg:col-span-7">
            <LabTrackWorkbench />
            <p className="panel-tight mt-2.5 border-l border-[#A9A9DB]/55 pl-3 text-[11px] leading-relaxed text-[#8C9AA5]">
              {labtrack.boundaryNote}
            </p>
          </div>

          <div className="order-1 min-w-0 lg:order-2 lg:col-span-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#A9A9DB]">
              DSA Evaluation Platform · {labtrack.status}
            </p>
            <h3
              id="project-labtrack"
              className="mt-2 font-display text-[clamp(2.2rem,4.4vw,4.6rem)] font-extrabold uppercase leading-[0.86] tracking-[-0.045em] text-[#E8E5DC]"
            >
              Lab<span className="text-[#6478B8]">Track</span>
            </h3>
            <p className="panel-lead mt-4 text-sm leading-relaxed text-[#8C9AA5]">
              {labtrack.description}
            </p>

            <ul className="panel-tight mt-4 grid gap-y-1.5 border-t border-[var(--world-line)] pt-4">
              {labtrack.highlights.map((item, idx) => (
                <li key={item} className="flex gap-2.5 text-xs leading-snug text-[#E8E5DC]/82">
                  <span
                    className={`mt-[6px] size-1 shrink-0 ${
                      idx % 3 === 1
                        ? 'bg-[#65B8A7]'
                        : idx % 3 === 2
                          ? 'bg-[#A9A9DB]'
                          : 'bg-[#6478B8]'
                    }`}
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ))}
            </ul>

            <div className="panel-tight mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenCaseStudy?.('labtrack')}
                className="inline-flex items-center gap-2 border border-[#6478B8]/70 bg-[#1B2834]/90 px-4 py-2.5 text-[12px] font-semibold uppercase tracking-[0.1em] text-[#E8E5DC] transition-[transform,background-color,border-color,color] duration-200 hover:-translate-y-0.5 hover:border-[#A9A9DB] hover:bg-[#6478B8]/22 hover:text-[#E8E5DC]"
              >
                Open case study <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </button>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#65B8A7]">
                MySQL · Judge0 · Docker
              </span>
            </div>
          </div>
        </div>

        <div className="hidden flex-wrap items-center gap-x-4 gap-y-1 border-t border-[var(--world-line)] pt-2.5 font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#8C9AA5] lg:flex">
          <span className="text-[#A9A9DB]">Stack</span>
          {labtrack.tech.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </div>
    </article>
  )
}
