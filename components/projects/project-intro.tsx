import { MoveRight } from 'lucide-react'
import { ChapterMark } from '@/components/chapter-mark'

export function ProjectIntro() {
  return (
    <div
      data-world="intro"
      className="project-intro world relative flex shrink-0 flex-col justify-between overflow-hidden px-6 pb-24 pt-28 md:px-10 lg:px-14 lg:pb-24 lg:pt-32"
    >
      <div className="projects-intro-bg pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="bg-grain pointer-events-none absolute inset-0 opacity-[0.16] mix-blend-overlay"
        aria-hidden="true"
      />

      <div className="relative">
        <ChapterMark index="04" label="Projects" />
        <h2 className="mt-6 font-display text-[clamp(2.1rem,4.6vw,4.6rem)] font-extrabold uppercase leading-[0.88] tracking-[-0.045em]">
          <span className="chrome-text block">Selected</span>{' '}
          <span className="chrome-outline block">Work</span>
        </h2>
        <p className="mt-7 max-w-md text-base leading-relaxed t-muted md:text-lg">
          Three products, three visual worlds. A sports operating system, an environmental
          intelligence platform, and a runtime security layer for AI agents.
        </p>
      </div>

      <div className="relative mt-12 flex items-center gap-4">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-[var(--world-line)] text-[var(--titanium)]">
          <MoveRight className="size-4" aria-hidden="true" />
        </span>
        <p className="eyebrow t-muted">
          Keep scrolling — the page travels sideways
        </p>
      </div>
    </div>
  )
}
