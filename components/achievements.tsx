import { ArrowUpRight, Trophy } from 'lucide-react'
import { certifications, hackathons } from '@/lib/portfolio-data'
import { ChapterMark } from '@/components/chapter-mark'
import { CountUp } from '@/components/count-up'

export function Achievements() {
  return (
    <section
      id="achievements"
      data-world="achievements"
      data-header-theme="light"
      aria-labelledby="achievements-title"
      className="world relative overflow-hidden border-t border-[var(--world-line)]"
    >
      <div className="achievements-stage pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="shell relative z-10 py-24 md:py-32">
        <ChapterMark index="06" label="Achievements" />

        <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2
            id="achievements-title"
            className="font-display text-[clamp(2rem,4.6vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.035em] lg:col-span-7"
          >
            Ideas, tested under pressure.
          </h2>
          <p className="text-sm leading-relaxed t-muted md:text-base lg:col-span-4 lg:col-start-9">
            Hackathons where concepts became prototypes, and certifications that sharpened
            the fundamentals.
          </p>
        </div>

        <ol className="achievement-timeline mt-14 space-y-6">
          {hackathons.map((hackathon) => (
            <li
              key={hackathon.name}
              className="achievement-timeline__item achievement-panel relative overflow-hidden border border-[var(--world-line)] p-6 md:p-9"
            >
              <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
                <div className="lg:col-span-6">
                  <p className="eyebrow flex flex-wrap items-center gap-x-2 gap-y-1 t-muted">
                    <Trophy className="size-3.5 t-accent" aria-hidden="true" />
                    Hackathon participation <span className="opacity-50">·</span> Project —{' '}
                    {hackathon.project}
                  </p>
                  <h3 className="mt-4 font-display text-2xl font-semibold leading-tight tracking-[-0.025em] md:text-4xl">
                    {hackathon.name}
                  </h3>

                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <span className="achievement-accent px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.15em]">
                      {hackathon.achievement}
                    </span>
                    {hackathon.team && (
                      <span className="border border-[var(--world-line)] px-3 py-1 text-[11px] uppercase tracking-[0.16em]">
                        Team {hackathon.team}
                      </span>
                    )}
                    {hackathon.pending && (
                      <span className="border border-[var(--world-line)] px-3 py-1 text-[11px] uppercase tracking-[0.16em] t-muted">
                        Result not announced
                      </span>
                    )}
                  </div>

                  <p className="mt-4 max-w-xl text-sm leading-relaxed t-muted md:text-[0.95rem]">
                    {hackathon.context}
                  </p>
                </div>

                <div className="lg:col-span-6">
                  <div className="grid gap-y-5 border-t border-[var(--world-line)] pt-5 sm:auto-cols-fr sm:grid-flow-col sm:gap-x-6">
                    {hackathon.scale.map((stat) => (
                      <div
                        key={stat.label}
                        className="sm:border-l sm:border-[var(--world-line)] sm:pl-5 sm:first:border-l-0 sm:first:pl-0"
                      >
                        <p
                          className={
                            stat.emphasis === 'numeric'
                              ? 'font-display text-4xl font-semibold leading-none tracking-[-0.035em] md:text-5xl'
                              : 'font-display text-[clamp(1.5rem,2.6vw,2.6rem)] font-semibold leading-none tracking-[-0.03em]'
                          }
                        >
                          {stat.count !== undefined ? (
                            <CountUp value={stat.count} suffix={stat.suffix ?? ''} />
                          ) : (
                            stat.value
                          )}
                        </p>
                        <p className="mt-2.5 text-[10.5px] uppercase tracking-[0.16em] t-muted">
                          {stat.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-20">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--world-line)] pb-5">
            <h3 className="font-display text-2xl font-semibold tracking-[-0.025em] md:text-3xl">
              Certifications
            </h3>
            <p className="eyebrow t-muted">Verified learning · 04 credentials</p>
          </div>

          <ol>
            {certifications.map((certification, index) => (
              <li
                key={certification.title}
                className="cert-row grid gap-2 border-b border-[var(--world-line)] py-5 md:grid-cols-12 md:items-center md:gap-6"
              >
                <span className="eyebrow t-muted md:col-span-1">
                  C0{index + 1}
                </span>

                <div className="md:col-span-5">
                  <p className="font-display text-base font-semibold leading-snug tracking-[-0.015em] md:text-lg">
                    {certification.title}
                  </p>
                  {certification.skills.length > 0 && (
                    <p className="mt-1.5 text-xs t-muted">
                      {certification.skills.join(' · ')}
                    </p>
                  )}
                </div>

                <p className="text-sm t-muted md:col-span-3">{certification.provider}</p>

                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 md:col-span-3 md:flex-col md:items-end md:justify-center md:gap-1 md:text-right">
                  <p className="text-sm font-medium">{certification.issued}</p>
                  {certification.credentialUrl ? (
                    <a
                      href={certification.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium t-accent underline-offset-4 hover:underline"
                    >
                      Verify credential
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  ) : certification.credentialId ? (
                    <p className="text-[11px] uppercase tracking-[0.12em] t-muted">
                      ID {certification.credentialId}
                    </p>
                  ) : null}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
