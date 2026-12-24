import { ArrowUpRight } from 'lucide-react'
import { agentshield, type FeaturedProject } from '@/lib/portfolio-data'
import { AgentShieldFlow } from './agentshield-flow'

export function ProjectAgentshield({
  onOpenCaseStudy,
}: {
  onOpenCaseStudy?: (projectId: FeaturedProject['id']) => void
}) {
  return (
    <article
      aria-labelledby="project-agentshield"
      data-project="agentshield"
      data-active="false"
      data-world="agentshield"
      className="project-panel world relative isolate flex shrink-0 flex-col overflow-hidden"
    >
      <div className="agentshield-stage pointer-events-none absolute inset-0" aria-hidden="true">
        {/* Restrained architectural trust-boundary perimeter geometry */}
        <svg
          viewBox="0 0 1200 720"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full opacity-55"
        >
          <rect
            x="40"
            y="84"
            width="1120"
            height="560"
            fill="none"
            stroke="rgba(113,134,155,0.22)"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
          <line x1="600" y1="84" x2="600" y2="644" stroke="rgba(54,217,245,0.08)" strokeWidth="1" />
        </svg>
      </div>

      <span
        aria-hidden="true"
        className="as-numeral pointer-events-none absolute right-6 top-16 select-none font-display font-extrabold leading-none lg:right-12 lg:top-14"
      >
        03
      </span>

      <div className="panel-body relative z-10 flex min-w-0 flex-1 flex-col justify-between px-6 pb-14 pt-24 md:px-10 lg:px-14 lg:pb-16 lg:pt-[82px]">
        {/* Compact midnight-navy security masthead */}
        <div className="flex min-w-0 flex-wrap items-end justify-between gap-4 border-b border-[#71869B]/28 pb-3">
          <div className="min-w-0">
            <p className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-[#36D9F5]">
              03 / Runtime Security Lab · Concept Development
            </p>
            <div className="mt-1.5 flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <h3
                id="project-agentshield"
                className="font-display text-[clamp(1.85rem,3.4vw,3.2rem)] font-extrabold uppercase leading-none tracking-[-0.045em] text-[#EAF4FA]"
              >
                Agent<span className="text-[#36D9F5]">Shield</span>
              </h3>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#71869B]">
                {agentshield.context.event}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <p className="hidden max-w-xs text-right text-[11.5px] leading-snug text-[#71869B] xl:block">
              {agentshield.coreIdea}
            </p>
            <button
              type="button"
              onClick={() => onOpenCaseStudy?.('agentshield')}
              className="inline-flex shrink-0 items-center gap-1.5 border border-[#36D9F5]/65 bg-[#0C1C32] px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#EAF4FA] transition-colors hover:border-[#36D9F5] hover:bg-[#36D9F5]/14"
            >
              Open case study <ArrowUpRight className="size-3.5 text-[#36D9F5]" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Dominant foreground runtime security architecture */}
        <div className="my-auto min-w-0 py-3">
          <AgentShieldFlow />
        </div>

        {/* Bottom capability annotation bar */}
        <ul className="hidden min-w-0 flex-wrap items-center justify-between gap-3 border-t border-[#71869B]/24 pt-2.5 font-mono text-[9.5px] uppercase tracking-[0.15em] text-[#71869B] lg:flex">
          {agentshield.concepts.slice(0, 4).map((concept) => (
            <li key={concept} className="flex items-center gap-2">
              <span className="size-1 bg-[#36D9F5]" aria-hidden="true" />
              {concept}
            </li>
          ))}
        </ul>
      </div>
    </article>
  )
}
