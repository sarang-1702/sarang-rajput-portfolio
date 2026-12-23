'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { education } from '@/lib/portfolio-data'
import { ChapterMark } from '@/components/chapter-mark'

export function Education() {
  const listRef = useRef<HTMLDivElement>(null)
  const lineRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    gsap.registerPlugin(ScrollTrigger)

    const ctx = gsap.context(() => {
      if (!lineRef.current || !listRef.current) return
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: listRef.current,
            start: 'top 72%',
            end: 'bottom 62%',
            scrub: 0.4,
          },
        },
      )
    }, listRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="education"
      data-world="education"
      data-header-theme="light"
      aria-labelledby="education-title"
      className="world relative overflow-hidden border-t border-[var(--world-line)]"
    >
      <div className="education-stage pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="shell relative z-10 py-20 md:py-28">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <ChapterMark index="02" label="Education" />
            <h3
              id="education-title"
              className="mt-5 font-display text-[clamp(1.9rem,4vw,3.6rem)] font-semibold leading-[1.04] tracking-[-0.035em]"
            >
              A foundation built in layers.
            </h3>
          </div>
          <p className="text-sm leading-relaxed t-muted md:col-span-4 md:col-start-9 md:text-base">
            Two chapters of formal study — a diploma that started the journey, and a degree
            still in progress.
          </p>
        </div>

        <div ref={listRef} className="relative mt-14 border-l border-[var(--world-line)] pl-8 md:pl-14">
          <div className="absolute -left-px top-0 h-full w-px" aria-hidden="true">
            <div
              ref={lineRef}
              className="h-full w-px origin-top bg-[var(--world-accent)]"
            />
          </div>

          <ol className="space-y-16 md:space-y-20">
            {education.map((entry) => (
              <li key={entry.degree} className="relative">
                <span
                  className="absolute -left-[calc(2rem+5px)] top-2 size-[11px] border-2 border-[var(--world-bg)] bg-[var(--world-accent)] md:-left-[calc(3.5rem+5px)]"
                  aria-hidden="true"
                />
                <div className="grid gap-8 md:grid-cols-12">
                  <div className="md:col-span-4">
                    <p className="eyebrow t-muted">{entry.period}</p>
                    <p className="mt-4 font-display text-4xl font-semibold leading-none tracking-[-0.035em] md:text-5xl">
                      {entry.highlight.value}
                    </p>
                    <p className="mt-2 text-xs uppercase tracking-[0.16em] t-muted">
                      {entry.highlight.label}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-2 border border-[var(--world-line)] px-3 py-1 text-[11px] uppercase tracking-[0.18em]">
                      <span
                        className="size-1.5 bg-[var(--world-accent)]"
                        aria-hidden="true"
                      />
                      {entry.status}
                    </span>
                  </div>

                  <div className="md:col-span-8">
                    <h4 className="font-display text-xl font-semibold leading-snug tracking-[-0.02em] md:text-2xl">
                      {entry.degree} — {entry.field}
                    </h4>
                    <p className="mt-2 text-base font-medium">{entry.institution}</p>
                    <ul className="mt-5 space-y-2.5">
                      {entry.activities.map((activity) => (
                        <li
                          key={activity}
                          className="flex gap-3 text-sm leading-relaxed t-muted"
                        >
                          <span
                            className="mt-[8px] size-1.5 shrink-0 rotate-45 bg-[var(--world-accent)]"
                            aria-hidden="true"
                          />
                          {activity}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
