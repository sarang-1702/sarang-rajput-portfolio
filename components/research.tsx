import { ArrowUpRight } from 'lucide-react'
import { research } from '@/lib/portfolio-data'
import { ChapterMark } from '@/components/chapter-mark'

const coverBars = [34, 52, 28, 66, 48, 82, 60, 44, 72, 96, 58, 40, 76, 52, 30]

export function Research() {
  const { paper } = research

  return (
    <section
      id="research"
      data-world="research"
      data-header-theme="dark"
      aria-labelledby="research-title"
      className="world relative overflow-hidden border-t border-[var(--world-line)]"
    >
      <div className="research-stage pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="shell relative z-10 py-24 md:py-32">
        <ChapterMark index="05" label="Research" />

        <div className="mt-7 grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <h2
              id="research-title"
              className="font-display text-[clamp(2.2rem,5.2vw,5rem)] font-semibold leading-[1] tracking-[-0.04em] text-balance"
            >
              Research <span className="text-[var(--world-accent)]">beyond</span> the classroom.
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed t-muted md:text-lg">
              A published research paper from my undergraduate journey — exploring how machines
              read sentiment across social media, from raw posts on X to a trained classifier.
            </p>

            <dl className="mt-9 grid max-w-2xl gap-px overflow-hidden border border-[var(--world-line)] bg-[var(--world-line)] sm:grid-cols-2">
              <div className="bg-[var(--world-bg)] p-4">
                <dt className="eyebrow t-muted">Publication</dt>
                <dd className="mt-1.5 text-sm font-medium leading-snug">{paper.journal}</dd>
              </div>
              <div className="bg-[var(--world-bg)] p-4">
                <dt className="eyebrow t-muted">Issue</dt>
                <dd className="mt-1.5 text-sm font-medium">
                  {paper.volume} — {paper.date}
                </dd>
              </div>
              <div className="bg-[var(--world-bg)] p-4">
                <dt className="eyebrow t-muted">DOI</dt>
                <dd className="mt-1.5 text-sm font-medium">
                  <a
                    href={paper.doiUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-[var(--world-accent)] underline-offset-4 transition-colors hover:text-[var(--world-accent)]"
                  >
                    {paper.doi} ↗
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </dd>
              </div>
              <div className="bg-[var(--world-bg)] p-4">
                <dt className="eyebrow t-muted">Author listed</dt>
                <dd className="mt-1.5 text-sm font-medium">{paper.author}</dd>
              </div>
            </dl>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={paper.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#0b1020] px-5 py-3.5 text-[13px] font-semibold tracking-[0.02em] text-white transition-[transform,background-color,color] duration-200 hover:-translate-y-0.5 hover:bg-[var(--world-accent)] hover:text-[var(--obsidian)]"
              >
                Read publication
                <ArrowUpRight className="size-4" aria-hidden="true" />
                <span className="sr-only">(PDF, opens in a new tab)</span>
              </a>
              <span className="text-xs t-muted">Published PDF · IJARSCT</span>
            </div>

            <ul className="mt-9 flex flex-wrap gap-2">
              {paper.areas.map((area) => (
                <li
                  key={area}
                  className="border border-[var(--world-line)] px-3 py-1.5 text-xs font-medium"
                >
                  {area}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <figure
              className="paper-preview lg:sticky lg:top-28"
              aria-label={`${paper.journalShort} publication cover preview`}
            >
              <div className="publication-stack relative mx-auto max-w-md">
                <span className="publication-sheet" aria-hidden="true" />
                <a
                  href={paper.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Read ${paper.title} as a PDF (opens in a new tab)`}
                  className="publication-cover-link group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--world-accent)]"
                >
                  <div className="publication-cover relative overflow-hidden shadow-[0_44px_90px_-36px_rgba(11,16,32,0.55)]">
                    <div className="relative p-6 md:p-7">
                      <div className="flex items-start justify-between gap-4 border-b border-white/15 pb-4">
                        <div>
                          <p className="font-display text-lg font-bold tracking-[0.08em] text-white">
                            IJARSCT
                          </p>
                          <p className="mt-1 max-w-[30ch] text-[9.5px] uppercase leading-relaxed tracking-[0.13em] text-[var(--text-secondary)]">
                            International Journal of Advanced Research in Science, Communication
                            and Technology
                          </p>
                        </div>
                        <p className="shrink-0 border border-white/20 px-2 py-1 text-[9px] uppercase tracking-[0.14em] text-[var(--titanium)]">
                          Vol. 4 · Issue 5
                        </p>
                      </div>

                      <div className="mt-8">
                        <p className="eyebrow text-[var(--copper-highlight)]">Machine Learning · NLP</p>
                        <p className="mt-4 font-display text-[1.65rem] font-semibold leading-[1.08] tracking-[-0.025em] text-white md:text-[1.9rem]">
                          {paper.title}
                        </p>
                        <p className="mt-4 text-sm font-medium text-[var(--text-primary)]">{paper.author}</p>
                      </div>

                      <div className="mt-8 flex h-24 items-end gap-1.5" aria-hidden="true">
                        {coverBars.map((height, index) => (
                          <span
                            key={index}
                            className="publication-bar flex-1"
                            style={{ height: `${height}%`, animationDelay: `${index * 0.13}s` }}
                          />
                        ))}
                      </div>
                      <div className="mt-1.5 flex justify-between text-[9px] uppercase tracking-[0.16em] text-[var(--text-secondary)]">
                        <span>Negative</span>
                        <span>Neutral</span>
                        <span>Positive</span>
                      </div>

                      <div className="mt-7 flex items-end justify-between gap-4 border-t border-white/15 pt-4">
                        <div>
                          <p className="text-[9px] uppercase tracking-[0.16em] text-[var(--text-secondary)]">
                            Published
                          </p>
                          <p className="mt-1 text-xs font-medium text-[var(--text-primary)]">{paper.date}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-[9px] uppercase tracking-[0.16em] text-[var(--text-secondary)]">
                            DOI
                          </p>
                          <p className="mt-1 text-xs font-medium text-[var(--text-primary)]">{paper.doi}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </a>
              </div>
              <figcaption className="mt-4 text-center text-[11px] uppercase tracking-[0.18em] t-muted">
                Publication preview — typeset for this portfolio
              </figcaption>
            </figure>
          </div>
        </div>

        <div className="mt-20 border-t border-[var(--world-line)] pt-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h3 className="font-display text-2xl font-semibold tracking-[-0.025em] md:text-3xl">
              Inside the paper
            </h3>
            <p className="text-sm t-muted">From raw posts to sentiment classification.</p>
          </div>

          <ol className="mt-8 grid gap-px overflow-hidden border border-[var(--world-line)] bg-[var(--world-line)] md:grid-cols-5">
            {paper.inside.map((step, index) => (
              <li key={step.label} className="bg-[var(--world-bg)] p-5">
                <p className="eyebrow text-[var(--world-accent)]">0{index + 1}</p>
                <p className="mt-3 font-display text-base font-semibold uppercase tracking-[0.02em]">
                  {step.label}
                </p>
                <p className="mt-2 text-sm leading-relaxed t-muted">{step.text}</p>
              </li>
            ))}
          </ol>

          <div className="research-result mt-6 flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between md:p-8">
            <div>
              <p className="eyebrow text-[var(--text-secondary)]">Reported result</p>
              <p className="mt-2 font-display text-2xl font-semibold tracking-[-0.025em] md:text-3xl">
                BERT reached <span className="text-[var(--copper-highlight)]">85% accuracy</span> in the study.
              </p>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-[var(--text-secondary)]">
              This is the result reported in the published paper — not a claim about a
              separate, independent model.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
