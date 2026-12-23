import { experience } from '@/lib/portfolio-data'

export function Experience() {
  return (
    <section
      id="experience"
      data-world="experience"
      data-header-theme="dark"
      aria-labelledby="experience-title"
      className="world relative pb-20 md:pb-28"
    >
      <div className="shell">
        <div className="experience-slab relative overflow-hidden bg-[var(--obsidian)] text-[var(--text-primary)]">
          <div
            className="experience-grid pointer-events-none absolute inset-0"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(52%_72%_at_95%_0%,rgba(197,138,104,0.08),transparent_66%)]"
            aria-hidden="true"
          />

          <div className="relative grid gap-10 p-7 md:p-12 lg:grid-cols-12 lg:p-16">
            <div className="lg:col-span-5">
              <p className="eyebrow flex items-center gap-3 text-[var(--text-secondary)]">
                <span className="h-px w-8 bg-[var(--copper-highlight)]" aria-hidden="true" />
                Experience
              </p>
              <h3
                id="experience-title"
                className="mt-5 font-display text-3xl font-semibold leading-tight tracking-[-0.025em] md:text-4xl"
              >
                {experience.role}
              </h3>
              <p className="mt-3 text-lg font-medium text-[var(--text-primary)]">
                {experience.organisation}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                <span className="border border-white/15 px-3 py-1.5 text-[11px] uppercase tracking-[0.18em] text-[var(--titanium)]">
                  {experience.kind}
                </span>
                <span className="border border-[var(--copper-highlight)]/50 bg-[var(--burnt-copper)]/10 px-3 py-1.5 text-[11px] uppercase tracking-[0.18em] text-[var(--text-primary)]">
                  {experience.duration}
                </span>
                <span className="border border-white/15 px-3 py-1.5 text-[11px] uppercase tracking-[0.18em] text-[var(--titanium)]">
                  {experience.domain}
                </span>
              </div>
            </div>

            <div className="lg:col-span-6 lg:col-start-7">
              <p className="text-base leading-relaxed text-[var(--text-secondary)] md:text-lg">
                {experience.description}
              </p>

              <div className="mt-8 border border-white/12 bg-white/[0.03] p-5 md:p-6">
                <p className="eyebrow text-[var(--copper-highlight)]">Internship project</p>
                <p className="mt-3 font-display text-xl font-semibold tracking-[-0.015em] md:text-2xl">
                  {experience.project}
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/10 pt-4">
                  <span className="eyebrow text-[var(--copper-highlight)]">Technologies</span>
                  {experience.technologies.map((technology) => (
                    <span key={technology} className="text-sm text-[var(--liquid-silver)]">
                      {technology}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
