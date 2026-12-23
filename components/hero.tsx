import type { CSSProperties } from 'react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { HeroBackdrop } from '@/components/hero-backdrop'
import { GithubIcon, LinkedinIcon } from '@/components/icons'
import { profile } from '@/lib/portfolio-data'

const delay = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties

export function Hero() {
  return (
    <section
      id="top"
      data-world="intro"
      data-header-theme="dark"
      aria-label="Introduction"
      className="world relative isolate overflow-hidden"
    >
      <HeroBackdrop />

      <div className="relative z-10 flex min-h-[100svh] flex-col">
        <div className="shell flex flex-1 flex-col justify-end pb-12 pt-28 md:pt-32 lg:pb-14">
          <p className="hero-rise eyebrow flex flex-wrap items-center gap-x-3 gap-y-1" style={delay(0)}>
            <span
              className="size-1.5 rounded-full bg-[#3f63ff] shadow-[0_0_16px_4px_rgba(63,99,255,0.6)]"
              aria-hidden="true"
            />
            <span>Developer</span>
            <span className="opacity-40" aria-hidden="true">
              ·
            </span>
            <span>Product Builder</span>
            <span className="opacity-40" aria-hidden="true">
              ·
            </span>
            <span>Technology Explorer</span>
          </p>

          <h1 className="mt-5 font-display text-[clamp(2.7rem,min(10.4vw,15vh),9.75rem)] font-extrabold uppercase leading-[0.86] tracking-[-0.045em]">
            <span className="hero-line">
              <span className="chrome-text" style={delay(70)}>
                I Build
              </span>
            </span>{' '}
            <span className="hero-line">
              <span className="chrome-outline" style={delay(150)}>
                What&rsquo;s
              </span>
            </span>{' '}
            <span className="hero-line">
              <span style={delay(230)}>
                <span className="chrome-text">Next</span>
                <span className="text-[#3f63ff]">.</span>
              </span>
            </span>
          </h1>

          <div className="mt-7 grid gap-7 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p
                className="hero-rise text-lg font-medium leading-snug tracking-[-0.01em] text-[#e9efff] md:text-xl"
                style={delay(430)}
              >
                {profile.tagline}
              </p>
              <p
                className="hero-rise mt-2.5 max-w-xl text-base leading-relaxed t-muted md:text-[1.02rem]"
                style={delay(480)}
              >
                {profile.heroLine}
              </p>

              <div
                className="hero-rise mt-7 flex flex-wrap items-center gap-3"
                style={delay(570)}
              >
                <a
                  href="#work"
                  className="inline-flex items-center gap-2 bg-[#2b4eff] px-5 py-3.5 text-[13px] font-semibold tracking-[0.02em] text-white shadow-[0_16px_44px_-14px_rgba(43,78,255,0.9)] transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-[#3f63ff]"
                >
                  Explore My Work <ArrowDown className="size-4" aria-hidden="true" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 border border-[#b9c7ff]/35 bg-white/[0.03] px-5 py-3.5 text-[13px] font-semibold tracking-[0.02em] text-[#eef2ff] transition-[transform,border-color,background-color] duration-200 hover:-translate-y-0.5 hover:border-[#6fe3ff]/70 hover:bg-white/[0.07]"
                >
                  Let&rsquo;s Connect <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
                <span
                  className="mx-1 hidden h-9 w-px bg-[var(--world-line)] sm:block"
                  aria-hidden="true"
                />
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile (opens in a new tab)"
                  className="inline-flex size-11 items-center justify-center border border-[#b9c7ff]/25 bg-white/[0.03] text-[#e7edff] transition-[transform,border-color,color] duration-200 hover:-translate-y-0.5 hover:border-[#6fe3ff]/70 hover:text-[#6fe3ff]"
                >
                  <GithubIcon className="size-[18px]" />
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile (opens in a new tab)"
                  className="inline-flex size-11 items-center justify-center border border-[#b9c7ff]/25 bg-white/[0.03] text-[#e7edff] transition-[transform,border-color,color] duration-200 hover:-translate-y-0.5 hover:border-[#6fe3ff]/70 hover:text-[#6fe3ff]"
                >
                  <LinkedinIcon className="size-[18px]" />
                </a>
              </div>
            </div>

            <div
              className="hero-rise hidden justify-self-end xl:col-span-4 xl:col-start-9 xl:block"
              style={delay(650)}
            >
              <p className="eyebrow text-[#93a5d8]">What drives me</p>
              <p className="mt-2.5 max-w-xs text-sm leading-relaxed text-[#dbe4ff]">
                {profile.supportingStatement}
              </p>
              <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed t-muted">
                <span
                  className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[#3f63ff] shadow-[0_0_12px_3px_rgba(63,99,255,0.6)]"
                  aria-hidden="true"
                />
                {profile.status} · Building Khelyug
              </p>
            </div>
          </div>
        </div>

        <div className="relative z-10 border-t border-[var(--world-line)]">
          <div className="shell flex h-14 items-center justify-between gap-4 text-[11px] uppercase tracking-[0.18em] t-muted">
            <a
              href="#about"
              className="flex items-center gap-2.5 transition-colors hover:text-[var(--world-fg)]"
            >
              <span className="scroll-line" aria-hidden="true" />
              Scroll to enter
            </a>
            <p className="hidden text-center md:block">{profile.centralMessage}</p>
            <p className="shrink-0">Maharashtra, India</p>
          </div>
        </div>
      </div>
    </section>
  )
}
