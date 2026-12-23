import { agentshield } from '@/lib/portfolio-data'
import { AgentShieldFlow } from './agentshield-flow'

export function ProjectAgentshield() {
  return (
    <article
      aria-labelledby="project-agentshield"
      data-project="agentshield"
      data-active="false"
      data-world="agentshield"
      className="project-panel world relative isolate flex shrink-0 flex-col overflow-hidden"
    >
      <div className="agentshield-stage pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="panel-body relative z-10 flex flex-1 flex-col px-6 pb-14 pt-24 md:px-10 lg:px-14 lg:pt-[88px]">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <p className="eyebrow flex items-center gap-3">
            <span className="size-2 rotate-45 bg-[var(--world-alert)]" aria-hidden="true" />
            Project {agentshield.index} <span className="opacity-40">/</span>{' '}
            {agentshield.category}
          </p>
          <p className="eyebrow flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-[var(--world-accent)]" aria-hidden="true" />
            Concept development
          </p>
        </div>

        <div className="mt-5 grid flex-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <h3
              id="project-agentshield"
              className="font-display text-[clamp(1.9rem,3.9vw,4rem)] font-extrabold uppercase leading-[0.88] tracking-[-0.045em] text-[var(--text-primary)]"
            >
              Agent<span className="t-alert">Shield</span>
            </h3>
            <p className="mt-3 max-w-md text-lg font-medium leading-snug text-[var(--world-accent)] md:text-xl">
              {agentshield.tagline}
            </p>
            <p className="panel-lead mt-3.5 max-w-xl text-sm leading-relaxed t-muted md:text-[0.95rem]">
              {agentshield.description}
            </p>

            <blockquote className="panel-tight mt-5 border-l-2 border-[var(--world-alert)] pl-4">
              <p className="eyebrow t-muted">Core idea</p>
              <p className="mt-1.5 max-w-md text-base font-medium leading-snug text-[var(--text-primary)] md:text-[1.05rem]">
                {agentshield.coreIdea}
              </p>
            </blockquote>

            <ul className="panel-tight mt-5 flex flex-wrap gap-2">
              {agentshield.concepts.map((concept) => (
                <li
                  key={concept}
                  className="panel-chip border border-[var(--world-line)] bg-white/[0.03] px-2.5 py-1.5 text-[11px] font-medium text-[var(--text-secondary)]"
                >
                  {concept}
                </li>
              ))}
            </ul>

            <div className="panel-tight mt-5 border-t border-[var(--world-line)] pt-3.5 text-[10.5px] uppercase tracking-[0.16em] t-muted">
              <p>
                {agentshield.context.event} <span className="opacity-50">·</span>{' '}
                {agentshield.context.track}
              </p>
              <p className="mt-1.5 t-accent">{agentshield.status}</p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <AgentShieldFlow />
          </div>
        </div>
      </div>
    </article>
  )
}
