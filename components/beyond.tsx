'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { beyond } from '@/lib/portfolio-data'
import { ChapterMark } from '@/components/chapter-mark'

export function Beyond() {
  const rootRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!rootRef.current) return
    gsap.registerPlugin(ScrollTrigger)

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((image) => {
        gsap.fromTo(
          image,
          { yPercent: -7 },
          {
            yPercent: 7,
            ease: 'none',
            scrollTrigger: {
              trigger: image.closest('figure') ?? image,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          },
        )
      })
    }, rootRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={rootRef}
      id="beyond"
      data-world="beyond"
      data-header-theme="dark"
      aria-labelledby="beyond-title"
      className="world relative overflow-hidden"
    >
      <div className="beyond-stage pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="shell relative py-24 md:py-32">
        <ChapterMark index="07" label="Beyond the screen" />

        <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2
            id="beyond-title"
            className="font-display text-[clamp(2.2rem,5.4vw,5.25rem)] font-extrabold uppercase leading-[0.93] tracking-[-0.04em] lg:col-span-7"
          >
            Beyond the <span className="t-accent">screen.</span>
          </h2>
          <p className="text-base leading-relaxed t-muted lg:col-span-4 lg:col-start-9">
            {beyond.intro}
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-12 lg:gap-10">
          <figure className="beyond-photo group relative lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src="/images/beyond-track.webp"
                alt="Silhouette of a sprinter exploding out of starting blocks on a track at dusk."
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                loading="lazy"
                decoding="async"
                className="scale-[1.16] object-cover"
                data-parallax
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#090a0b]/88 via-[#090a0b]/12 to-transparent"
                aria-hidden="true"
              />
            </div>
            <figcaption className="absolute inset-x-0 bottom-0 p-5 md:p-7">
              <p className="eyebrow text-[var(--copper-highlight)]">{beyond.athletics.kind}</p>
              <p className="mt-2 font-display text-2xl font-semibold leading-tight tracking-[-0.025em] text-[var(--text-primary)] md:text-3xl">
                {beyond.athletics.title}
              </p>
              <p className="mt-1.5 text-sm text-[var(--text-secondary)]">{beyond.athletics.description}</p>
            </figcaption>
          </figure>

          <div className="flex flex-col justify-center lg:col-span-7 lg:pl-4">
            <p className="eyebrow t-accent">{beyond.leadership.kind}</p>
            <h3 className="mt-4 font-display text-[clamp(1.9rem,3.6vw,3.4rem)] font-semibold leading-[1.03] tracking-[-0.035em]">
              Health &amp; Sports <span className="whitespace-nowrap">Co-Chair</span>
            </h3>
            <p className="mt-3 text-lg font-medium">{beyond.leadership.org}</p>
            <p className="mt-5 max-w-xl text-base leading-relaxed t-muted">
              {beyond.leadership.description}
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {beyond.leadership.themes.map((theme) => (
                <li
                  key={theme}
                  className="border border-[var(--world-line)] px-3 py-1.5 text-xs font-medium"
                >
                  {theme}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-20 grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="order-2 lg:order-1 lg:col-span-6">
            <p className="eyebrow t-accent">{beyond.cricket.kind}</p>
            <h3 className="mt-4 font-display text-[clamp(1.9rem,3.4vw,3.2rem)] font-semibold leading-[1.04] tracking-[-0.035em]">
              {beyond.cricket.title}
            </h3>
            <p className="mt-2 text-base font-medium">{beyond.cricket.org}</p>
            <p className="mt-4 max-w-lg text-base leading-relaxed t-muted">
              {beyond.cricket.description}
            </p>

            <div className="mt-7 max-w-md border border-[var(--world-line)] bg-[var(--obsidian)]/70">
              <div className="flex items-center justify-between gap-2 border-b border-[var(--world-line)] px-4 py-2 text-[9.5px] font-mono uppercase tracking-[0.16em] text-[var(--titanium)]">
                <span>Team Record · Cricket</span>
                <span className="text-[var(--copper-highlight)]">Diploma Years</span>
              </div>
              <dl className="grid grid-cols-2 gap-px bg-[var(--world-line)]">
                {beyond.cricket.stats.map((stat) => (
                  <div key={stat.label} className="bg-[var(--world-bg)] p-5">
                    <dt className="font-display text-5xl font-semibold leading-none tracking-[-0.04em] t-accent">
                      {stat.value}
                    </dt>
                    <dd className="eyebrow mt-2.5 t-muted">{stat.label}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <figure className="beyond-photo group relative order-1 overflow-hidden lg:order-2 lg:col-span-6">
            <div className="relative aspect-[16/11] overflow-hidden">
              <Image
                src="/images/beyond-cricket.webp"
                alt="A red leather cricket ball resting beside wooden stumps on a pitch in golden evening light."
                fill
                sizes="(min-width: 1024px) 48vw, 100vw"
                loading="lazy"
                decoding="async"
                className="scale-[1.16] object-cover"
                data-parallax
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#090a0b]/62 via-transparent to-transparent"
                aria-hidden="true"
              />
            </div>
          </figure>
        </div>

        <div className="mt-16 grid gap-4 border-t border-[var(--world-line)] pt-8 md:grid-cols-12 md:items-baseline md:gap-6">
          <p className="eyebrow t-accent md:col-span-2">{beyond.association.kind}</p>
          <h3 className="font-display text-xl font-semibold leading-tight tracking-[-0.02em] md:col-span-5 md:text-2xl">
            {beyond.association.title}
          </h3>
          <p className="text-sm leading-relaxed t-muted md:col-span-5">
            {beyond.association.description}
          </p>
        </div>
      </div>
    </section>
  )
}
