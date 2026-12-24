import { MoveRight } from 'lucide-react'

export function ProjectIntro() {
  return (
    <div
      data-world="intro"
      className="project-intro world relative flex shrink-0 flex-col justify-between overflow-hidden px-6 pb-20 pt-28 md:px-10 lg:px-14 lg:pb-24 lg:pt-28"
    >
      <div className="projects-intro-bg pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="bg-grain pointer-events-none absolute inset-0 opacity-[0.14] mix-blend-overlay"
        aria-hidden="true"
      />

      <div className="relative">
        <p className="eyebrow flex items-center gap-3 text-[var(--liquid-silver)]">
          <span className="inline-block size-1.5 bg-[var(--burnt-copper)]" aria-hidden="true" />
          <span>04</span>
          <span className="opacity-35" aria-hidden="true">
            —
          </span>
          <span>Selected Work</span>
        </p>

        <span className="mt-5 block h-px w-full bg-[var(--world-line)]" aria-hidden="true" />

        <h2 className="mt-8 font-display text-[clamp(1.85rem,3.6vw,3.7rem)] font-bold uppercase leading-[0.94] tracking-[-0.045em] text-[var(--liquid-silver)]">
          <span className="block">Ideas</span>
          <span className="exhibit-outline block">are only</span>
          <span className="block">
            the beginning<span className="text-[var(--copper-highlight)]">.</span>
          </span>
        </h2>

        <p className="mt-7 max-w-sm text-[15px] leading-relaxed t-muted">
          An evolving collection of systems, experiments and products shaped through engineering,
          iteration and a curiosity for how things work.
        </p>
      </div>

      <div className="relative mt-12 border-t border-[var(--world-line)] pt-5">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <span className="flex size-9 shrink-0 items-center justify-center border border-[var(--world-line)] text-[var(--copper-highlight)]">
              <MoveRight className="size-4" aria-hidden="true" />
            </span>
            <p className="eyebrow text-[10px] t-muted">Scroll sideways · 04 installations</p>
          </div>
          <span className="font-mono text-[10px] tracking-[0.18em] text-[var(--titanium)]">
            01—04
          </span>
        </div>
      </div>
    </div>
  )
}
