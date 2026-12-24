import type { CSSProperties } from 'react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { HeroBackdrop } from '@/components/hero-backdrop'
import { HeroScrollHeadline } from '@/components/hero-scroll-headline'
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
      className="hero-section world relative isolate min-h-[100svh] overflow-hidden bg-[var(--obsidian)]"
    >
      {/* z-0 background void + z-10 transparent R3F Canvas / SVG ring fallback */}
      <HeroBackdrop />

      {/* z-20 — Primary typography crossing horizontally through ring center */}
      <div className="hero-center-band pointer-events-none relative z-20 flex min-h-[100svh] flex-col items-center justify-center px-4 pb-24 pt-24 text-center sm:px-8">
        <p
          className="hero-rise eyebrow mb-5 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-[var(--liquid-silver)]/92 drop-shadow-[0_1px_10px_rgba(9,10,11,0.95)] sm:mb-6"
          style={delay(40)}
        >
          <span
            className="size-1.5 rounded-full bg-[var(--burnt-copper)] shadow-[0_0_12px_2px_rgba(166,94,63,0.45)]"
            aria-hidden="true"
          />
          {profile.roles.map((role, index) => (
            <span key={role} className="flex items-center gap-x-2.5">
              {index > 0 && (
                <span className="opacity-40" aria-hidden="true">
                  ·
                </span>
              )}
              {role}
            </span>
          ))}
        </p>

        <HeroScrollHeadline />

        {/* z-30 — Lower aperture tagline and compact CTAs */}
        <div className="pointer-events-auto relative z-30 mt-6 flex max-w-xl flex-col items-center sm:mt-8">
          <p
            className="hero-rise text-sm font-normal leading-relaxed text-[var(--text-primary)]/92 drop-shadow-[0_1px_12px_rgba(9,10,11,0.92)] sm:text-base"
            style={delay(360)}
          >
            {profile.tagline}
          </p>

          <div
            className="hero-rise mt-6 flex flex-wrap items-center justify-center gap-3"
            style={delay(460)}
          >
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--liquid-silver)] px-6 py-3 text-[12px] font-semibold uppercase tracking-[0.12em] text-[var(--obsidian)] shadow-[0_14px_38px_-14px_rgba(229,232,231,0.5)] transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-[var(--copper-highlight)]"
            >
              Explore Work <ArrowDown className="size-3.5" aria-hidden="true" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--titanium)]/35 bg-[var(--obsidian)]/70 px-5 py-3 text-[12px] font-semibold uppercase tracking-[0.12em] text-[var(--text-primary)] backdrop-blur-sm transition-[transform,border-color,color] duration-200 hover:-translate-y-0.5 hover:border-[var(--copper-highlight)] hover:text-[var(--copper-highlight)]"
            >
              Connect <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
          </div>

          <div
            className="hero-rise mt-4 flex items-center gap-2.5"
            style={delay(540)}
          >
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile (opens in a new tab)"
              className="inline-flex size-9 items-center justify-center rounded-full border border-[var(--titanium)]/35 bg-[var(--obsidian)]/80 text-[var(--liquid-silver)]/90 transition-[border-color,color] duration-200 hover:border-[var(--copper-highlight)] hover:text-[var(--copper-highlight)]"
            >
              <GithubIcon className="size-4" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile (opens in a new tab)"
              className="inline-flex size-9 items-center justify-center rounded-full border border-[var(--titanium)]/35 bg-[var(--obsidian)]/80 text-[var(--liquid-silver)]/90 transition-[border-color,color] duration-200 hover:border-[var(--copper-highlight)] hover:text-[var(--copper-highlight)]"
            >
              <LinkedinIcon className="size-4" />
            </a>
          </div>
        </div>
      </div>

      {/* z-30 — Minimal perimeter annotations and integrated scroll cue */}
      <div className="hero-perimeter pointer-events-none absolute inset-x-0 bottom-0 z-30">
        <div className="shell flex h-16 items-end justify-between gap-4 pb-5 text-[10.5px] uppercase tracking-[0.2em] t-muted">
          <p className="hero-rise shrink-0" style={delay(620)}>
            {profile.location}
          </p>

          <a
            href="#about"
            className="hero-rise hero-scroll-cue pointer-events-auto absolute bottom-5 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 transition-colors hover:text-[var(--text-primary)]"
            style={delay(680)}
          >
            <span className="text-[9.5px] tracking-[0.22em]">Scroll</span>
            <span className="hero-scroll-track" aria-hidden="true">
              <span className="hero-scroll-bar" />
            </span>
          </a>

          <p className="hero-rise shrink-0 font-mono text-[var(--titanium)]" style={delay(620)}>
            01 — 08
          </p>
        </div>
      </div>

      {/* Seamless transition veil fading Chapter 01 into Chapter 02 */}
      <div className="hero-exit-veil pointer-events-none absolute inset-0 z-[15]" aria-hidden="true" />
    </section>
  )
}
