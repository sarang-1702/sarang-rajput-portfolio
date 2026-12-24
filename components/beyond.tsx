'use client'

import { useEffect, useRef, type PointerEvent } from 'react'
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

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== 'mouse' || !rootRef.current) return
    const bounds = rootRef.current.getBoundingClientRect()
    rootRef.current.style.setProperty('--atelier-pointer-x', `${event.clientX - bounds.left}px`)
    rootRef.current.style.setProperty('--atelier-pointer-y', `${event.clientY - bounds.top}px`)
  }

  const handlePointerLeave = () => {
    rootRef.current?.style.removeProperty('--atelier-pointer-x')
    rootRef.current?.style.removeProperty('--atelier-pointer-y')
  }

  return (
    <section
      ref={rootRef}
      id="beyond"
      data-world="beyond"
      data-header-theme="light"
      aria-labelledby="beyond-title"
      className="world beyond-world relative overflow-hidden"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div className="beyond-stage pointer-events-none absolute inset-0" aria-hidden="true" />
      <span className="beyond-numeral" aria-hidden="true">
        07
      </span>

      <div className="shell relative z-10 py-24 md:py-32">
        <div className="beyond-heading">
          <ChapterMark index="07" label="Beyond engineering" />

          <div className="beyond-intro">
            <h2
              id="beyond-title"
              className="font-display text-[clamp(3.1rem,8.7vw,8.6rem)] font-extrabold uppercase leading-[0.82] tracking-[-0.075em]"
            >
              Beyond the
              <br />
              <span className="beyond-title-accent">code.</span>
            </h2>
            <p className="beyond-intro__copy text-base leading-relaxed md:text-lg">
              Engineering is one dimension of the journey. Competition, collaboration and the
              experiences beyond the screen shape the rest.
            </p>
          </div>
          <div className="beyond-heading__rule" aria-hidden="true">
            <span>Human dimension</span>
            <span>Exhibition / 07</span>
          </div>
        </div>

        <section className="beyond-sports" aria-labelledby="beyond-sports-title">
          <div className="beyond-section-heading">
            <p className="eyebrow">Sport &amp; movement</p>
            <h3 id="beyond-sports-title">Competition &amp; participation</h3>
            <span className="beyond-section-heading__index" aria-hidden="true">
              01 — 02
            </span>
          </div>

          <div className="beyond-sports__layout">
            <figure className="beyond-photo beyond-photo--athletics">
              <div className="beyond-photo__image">
                <Image
                  src="/images/beyond-track.webp"
                  alt="Silhouette of a sprinter exploding out of starting blocks on a track at dusk."
                  fill
                  sizes="(min-width: 1024px) 34vw, 100vw"
                  loading="lazy"
                  decoding="async"
                  className="object-cover"
                  data-parallax
                />
                <span className="beyond-photo__light" aria-hidden="true" />
              </div>
              <figcaption className="beyond-photo__caption">
                <p className="eyebrow">{beyond.athletics.kind}</p>
                <p className="mt-2 font-display text-2xl font-semibold leading-tight tracking-[-0.035em] md:text-3xl">
                  {beyond.athletics.title}
                </p>
                <p className="mt-2 text-sm leading-relaxed">{beyond.athletics.description}</p>
              </figcaption>
              <span className="beyond-photo__annotation" aria-hidden="true">
                FIELD NOTE / 01
              </span>
            </figure>

            <article className="beyond-cricket">
              <figure className="beyond-photo beyond-photo--cricket">
                <div className="beyond-photo__image">
                  <Image
                    src="/images/beyond-cricket.webp"
                    alt="A red leather cricket ball resting beside wooden stumps on a pitch in golden evening light."
                    fill
                    sizes="(min-width: 1024px) 56vw, 100vw"
                    loading="lazy"
                    decoding="async"
                    className="object-cover"
                    data-parallax
                  />
                  <span className="beyond-photo__light" aria-hidden="true" />
                </div>
                <figcaption className="beyond-cricket__caption">
                  <p className="eyebrow">{beyond.cricket.kind}</p>
                  <p className="mt-2 font-display text-2xl font-semibold leading-tight tracking-[-0.035em] md:text-3xl">
                    {beyond.cricket.title}
                  </p>
                  <p className="mt-1 text-sm">{beyond.cricket.org}</p>
                </figcaption>
              </figure>

              <div className="beyond-cricket__details">
                <p className="max-w-md text-sm leading-relaxed md:text-base">
                  {beyond.cricket.description}
                </p>
                <dl className="beyond-record">
                  {beyond.cricket.stats.map((stat) => (
                    <div className="beyond-record__item" key={stat.label}>
                      <dt>{stat.label}</dt>
                      <dd>{stat.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <span className="beyond-cricket__trace" aria-hidden="true" />
            </article>
          </div>
        </section>

        <section className="beyond-leadership" aria-labelledby="beyond-leadership-title">
          <div className="beyond-leadership__index">
            <span className="eyebrow">{beyond.leadership.kind}</span>
            <span aria-hidden="true">02</span>
          </div>
          <div className="beyond-leadership__content">
            <p className="beyond-leadership__org">{beyond.leadership.org}</p>
            <h3
              id="beyond-leadership-title"
              className="font-display text-[clamp(2.1rem,5vw,4.6rem)] font-semibold leading-[0.96] tracking-[-0.06em]"
            >
              {beyond.leadership.title}
            </h3>
            <p className="beyond-leadership__description">{beyond.leadership.description}</p>
            <ul className="beyond-themes" aria-label="Areas of involvement">
              {beyond.leadership.themes.map((theme) => (
                <li key={theme}>{theme}</li>
              ))}
            </ul>
          </div>
          <div className="beyond-association">
            <p className="eyebrow">{beyond.association.kind}</p>
            <h4>{beyond.association.title}</h4>
            <p className="beyond-association__org">{beyond.association.org}</p>
            <p className="beyond-association__description">{beyond.association.description}</p>
          </div>
        </section>
      </div>
    </section>
  )
}
