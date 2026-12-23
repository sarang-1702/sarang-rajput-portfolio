import { experience } from '@/lib/portfolio-data'

export function Experience() {
  return (
    <section
      id="experience"
      data-world="paper"
      data-header-theme="light"
      aria-labelledby="experience-title"
      className="world relative pb-20 md:pb-28"
    >
      <div className="shell">
        <div className="experience-slab relative overflow-hidden bg-[#050a1c] text-[#eef2ff]">
          <div
            className="experience-grid pointer-events-none absolute inset-0"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_80%_at_95%_0%,rgba(43,78,255,0.35),transparent_66%)]"
            aria-hidden="true"
          />

          <div className="relative grid gap-10 p-7 md:p-12 lg:grid-cols-12 lg:p-16">
            <div className="lg:col-span-5">
              <p className="eyebrow flex items-center gap-3 text-[#9fb2ff]">
                <span className="h-px w-8 bg-[#2b4eff]" aria-hidden="true" />
                Experience
              </p>
              <h3
                id="experience-title"
                className="mt-5 font-display text-3xl font-semibold leading-tight tracking-[-0.025em] md:text-4xl"
              >
                {experience.role}
              </h3>
              <p className="mt-3 text-lg font-medium text-[#dfe6ff]">
                {experience.organisation}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                <span className="border border-white/15 px-3 py-1.5 text-[11px] uppercase tracking-[0.18em] text-[#c9d4ff]">
                  {experience.kind}
                </span>
                <span className="border border-[#2b4eff]/60 bg-[#2b4eff]/15 px-3 py-1.5 text-[11px] uppercase tracking-[0.18em] text-[#dbe3ff]">
                  {experience.duration}
                </span>
                <span className="border border-white/15 px-3 py-1.5 text-[11px] uppercase tracking-[0.18em] text-[#c9d4ff]">
                  {experience.domain}
                </span>
              </div>
            </div>

            <div className="lg:col-span-6 lg:col-start-7">
              <p className="text-base leading-relaxed text-[#c7d2f5] md:text-lg">
                {experience.description}
              </p>

              <div className="mt-8 border border-white/12 bg-white/[0.03] p-5 md:p-6">
                <p className="eyebrow text-[#8fa3e8]">Internship project</p>
                <p className="mt-3 font-display text-xl font-semibold tracking-[-0.015em] md:text-2xl">
                  {experience.project}
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/10 pt-4">
                  <span className="eyebrow text-[#8fa3e8]">Technologies</span>
                  {experience.technologies.map((technology) => (
                    <span key={technology} className="text-sm text-[#e3e9ff]">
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
