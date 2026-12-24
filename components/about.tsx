'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { about, profile } from '@/lib/portfolio-data'
import { ScrollWords } from '@/components/scroll-words'

const headlineLines = [
  { text: 'ENGINEERING', indent: false, outline: false, copperDot: false },
  { text: 'BEGINS WITH', indent: true, outline: true, copperDot: false },
  { text: 'CURIOSITY', indent: false, outline: false, copperDot: true },
] as const

const narrativeBlocks = [
  {
    index: '01',
    label: 'Mindset',
    text: 'My approach to technology goes beyond writing code. I’m interested in understanding how things work, identifying the problems worth solving, and shaping ideas into thoughtful digital experiences.',
  },
  {
    index: '02',
    label: 'Foundation',
    text: 'With a foundation in Computer Engineering, I explore software development, intelligent systems and product thinking through hands-on projects and experimentation.',
  },
  {
    index: '03',
    label: 'Perspective',
    text: 'I enjoy moving between the details of implementation and the bigger picture of how a product should work — connecting technology, usability and purpose.',
  },
  {
    index: '04',
    label: 'Practice',
    text: 'For me, every project is an opportunity to question assumptions, learn something new and build with greater intention.',
  },
] as const

const closingTriad = [
  { index: 'I', lead: 'Curiosity', tail: 'starts the process.' },
  { index: 'II', lead: 'Engineering', tail: 'gives it direction.' },
  { index: 'III', lead: 'Building', tail: 'gives it meaning.' },
] as const

export function About() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const root = sectionRef.current
    if (!root) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    gsap.registerPlugin(ScrollTrigger)

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-about-rule]',
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.9,
          ease: 'power3.out',
          stagger: 0.08,
          scrollTrigger: {
            trigger: root,
            start: 'top 78%',
            once: true,
          },
        },
      )

      gsap.fromTo(
        '[data-about-line]',
        { yPercent: 108 },
        {
          yPercent: 0,
          duration: 0.95,
          ease: 'power4.out',
          stagger: 0.1,
          scrollTrigger: {
            trigger: root,
            start: 'top 76%',
            once: true,
          },
        },
      )

      gsap.fromTo(
        '[data-about-reveal]',
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          stagger: 0.08,
          scrollTrigger: {
            trigger: '[data-about-spread]',
            start: 'top 80%',
            once: true,
          },
        },
      )

      gsap.fromTo(
        '[data-about-plate]',
        { opacity: 0, y: 22 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          delay: 0.14,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '[data-about-spread]',
            start: 'top 80%',
            once: true,
          },
        },
      )
    }, root)

    return () => ctx.revert()
  }, [])

  return (
    <>
      <section
        ref={sectionRef}
        id="about"
        data-world="about"
        data-header-theme="light"
        aria-labelledby="about-title"
        className="about-editorial world relative overflow-hidden"
      >
        <div className="shell relative py-24 md:py-32 lg:py-36">
          {/* Masthead */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5">
            <p className="eyebrow flex items-center gap-3 text-[#111416]">
              <span className="inline-block size-1.5 bg-[#a65e3f]" aria-hidden="true" />
              <span>02</span>
              <span className="opacity-35" aria-hidden="true">
                —
              </span>
              <span>About</span>
            </p>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#4d5559]">
              Editorial Monograph <span className="mx-2 text-[#a65e3f]">/</span> Issue 01
            </p>
          </div>

          <span
            data-about-rule
            aria-hidden="true"
            className="about-rule block h-px w-full origin-left"
          />

          {/* Monumental opening display headline */}
          <div className="py-10 md:py-14 lg:py-16">
            <h2
              id="about-title"
              aria-label="Engineering begins with curiosity."
              className="about-display font-display font-bold uppercase tracking-[-0.045em] text-[#111416]"
            >
              {headlineLines.map((line, index) => (
                <span key={line.text} className="block">
                  <span
                    className={`relative block overflow-hidden py-1.5 md:py-2.5 ${
                      line.indent ? 'md:pl-[12%] lg:pl-[16%]' : ''
                    }`}
                  >
                    {line.indent && (
                      <span
                        aria-hidden="true"
                        className="about-margin-note hidden font-mono text-[10px] font-normal uppercase tracking-[0.18em] text-[#a65e3f] md:block"
                      >
                        02 — Note
                        <br />
                        <span className="text-[#4d5559]">Systems &amp; Craft</span>
                      </span>
                    )}
                    <span
                      data-about-line
                      className={`block ${line.outline ? 'about-outline' : ''}`}
                    >
                      {line.text}
                      {line.copperDot && <span className="text-[#a65e3f]">.</span>}
                    </span>
                  </span>
                  {index < headlineLines.length - 1 && (
                    <span
                      data-about-rule
                      aria-hidden="true"
                      className="about-rule block h-px w-full origin-left"
                    />
                  )}
                </span>
              ))}
            </h2>
          </div>

          <span
            data-about-rule
            aria-hidden="true"
            className="about-rule block h-px w-full origin-left"
          />

          {/* Asymmetric monograph feature spread */}
          <div
            data-about-spread
            className="mt-14 grid gap-14 lg:mt-20 lg:grid-cols-12 lg:items-start lg:gap-10"
          >
            {/* Left architectural specimen plate + verified profile index */}
            <aside className="relative lg:col-span-4" data-about-plate>
              <span
                aria-hidden="true"
                className="about-copper-bar absolute -top-2.5 left-6 z-20 h-[2px] w-16 bg-[#a65e3f]"
              />
              <div className="about-plate relative overflow-hidden bg-[#d9dcd9] p-6 sm:p-8">
                {/* Crisp registration ticks */}
                <span aria-hidden="true" className="about-tick about-tick--tl" />
                <span aria-hidden="true" className="about-tick about-tick--br" />

                <span
                  aria-hidden="true"
                  className="about-monogram pointer-events-none select-none font-display font-extrabold leading-none tracking-[-0.06em]"
                >
                  SR
                </span>

                <div className="relative z-10 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-[#4d5559]">
                  <span>Profile Index</span>
                  <span className="text-[#a65e3f]">02 — A</span>
                </div>

                <dl className="relative z-10 mt-24 border-t border-[#111416]/16 sm:mt-32">
                  {about.facts.map((fact) => (
                    <div
                      key={fact.label}
                      className="grid grid-cols-[5rem_minmax(0,1fr)] gap-3 border-b border-[#111416]/16 py-3.5"
                    >
                      <dt className="pt-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#4d5559]">
                        {fact.label}
                      </dt>
                      <dd className="text-[13.5px] font-medium leading-snug text-[#111416]">
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <p className="relative z-10 mt-6 font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#4d5559]">
                  Maharashtra, India · B.Tech CE
                </p>
              </div>
            </aside>

            {/* Right editorial lead & asymmetric narrative columns */}
            <div className="lg:col-span-7 lg:col-start-6">
              <p
                data-about-reveal
                className="about-lead max-w-[30ch] font-medium tracking-[-0.02em] text-[#111416]"
              >
                I’m drawn to the space where engineering meets{' '}
                <span className="text-[#a65e3f]">imagination</span> — where complex ideas become
                systems people can actually use.
              </p>

              <div className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2">
                {narrativeBlocks.map((block) => (
                  <article
                    key={block.index}
                    data-about-reveal
                    className="border-t border-[#111416]/18 pt-4"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-[#a65e3f]">
                        {block.index}
                      </span>
                      <span className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#4d5559]">
                        {block.label}
                      </span>
                    </div>
                    <p className="mt-3.5 text-[15px] leading-[1.68] text-[#323a3e]">
                      {block.text}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>

          {/* Closing editorial triad */}
          <div className="mt-20 border-t border-[#111416]/18 pt-10 lg:mt-24">
            <div className="grid gap-8 md:grid-cols-3 md:gap-10">
              {closingTriad.map((step) => (
                <p
                  key={step.index}
                  data-about-reveal
                  className="flex items-baseline gap-3.5 text-[clamp(1.15rem,1.7vw,1.45rem)] font-medium leading-[1.3] tracking-[-0.015em] text-[#111416]"
                >
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#a65e3f]">
                    {step.index}
                  </span>
                  <span>
                    <strong className="font-display font-semibold tracking-[-0.025em]">
                      {step.lead}
                    </strong>{' '}
                    <span className="text-[#4d5559]">{step.tail}</span>
                  </span>
                </p>
              ))}
            </div>

            <div
              data-about-reveal
              className="mt-12 flex flex-wrap items-center justify-between gap-6 border-t border-[#111416]/14 pt-6 text-[11px] uppercase tracking-[0.16em]"
            >
              <span className="font-mono text-[#4d5559]">Index navigation</span>
              <nav aria-label="Chapter shortcuts" className="flex flex-wrap items-center gap-x-6 gap-y-2">
                <a
                  href="#stack"
                  className="font-semibold text-[#111416] underline decoration-[#a65e3f] underline-offset-4 transition-colors hover:text-[#a65e3f]"
                >
                  03 Capability Atlas
                </a>
                <a
                  href="#work"
                  className="font-semibold text-[#111416] underline decoration-[#a65e3f] underline-offset-4 transition-colors hover:text-[#a65e3f]"
                >
                  04 Exhibition
                </a>
                <a
                  href="#research"
                  className="font-semibold text-[#111416] underline decoration-[#a65e3f] underline-offset-4 transition-colors hover:text-[#a65e3f]"
                >
                  05 Research
                </a>
              </nav>
            </div>
          </div>
        </div>
      </section>

      <section
        data-world="intro"
        data-header-theme="dark"
        aria-label="Operating principle"
        className="statement-band world relative overflow-hidden"
      >
        <div
          className="bg-grain pointer-events-none absolute inset-0 opacity-[0.16] mix-blend-overlay"
          aria-hidden="true"
        />
        <div className="shell relative py-20 md:py-28">
          <p className="eyebrow flex items-center gap-3 text-[var(--text-secondary)]">
            <span className="h-px w-8 bg-[var(--copper-highlight)]" aria-hidden="true" />
            The operating principle
          </p>
          <ScrollWords
            text={profile.centralMessage}
            accentFrom="Then"
            className="mt-6 max-w-6xl font-display text-[clamp(2rem,5.2vw,4.9rem)] font-semibold uppercase leading-[1.02] tracking-[-0.035em] text-[var(--text-primary)]"
          />
        </div>
      </section>
    </>
  )
}
