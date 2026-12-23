import { about, profile } from '@/lib/portfolio-data'
import { ChapterMark } from '@/components/chapter-mark'
import { ScrollWords } from '@/components/scroll-words'

export function About() {
  return (
    <>
      <section
        id="about"
        data-world="about"
        data-header-theme="light"
        aria-labelledby="about-title"
        className="world relative overflow-hidden border-t border-[var(--world-line)]"
      >
        <div className="about-stage pointer-events-none absolute inset-0" aria-hidden="true" />

        <div className="shell relative py-24 md:py-32 lg:py-40">
          <ChapterMark index="02" label="About" />

          <div className="mt-8 grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <h2
                id="about-title"
                className="font-display text-[clamp(2.1rem,5.1vw,5rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-balance"
              >
                Curiosity is where{' '}
                <span className="text-[var(--world-accent)]">everything</span> begins.
              </h2>
            </div>

            <div className="lg:col-span-4 lg:pt-2">
              <dl className="border-t border-[var(--world-line)]">
                {about.facts.map((fact) => (
                  <div
                    key={fact.label}
                    className="flex gap-4 border-b border-[var(--world-line)] py-3.5"
                  >
                    <dt className="eyebrow w-20 shrink-0 pt-0.5 t-muted">{fact.label}</dt>
                    <dd className="text-sm font-medium leading-relaxed">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="mt-16 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-2">
              <p className="eyebrow t-muted lg:sticky lg:top-28">
                Profile
                <br />
                02 — A
              </p>
            </div>

            <div className="lg:col-span-9 lg:col-start-4">
              <p className="max-w-4xl text-2xl font-medium leading-[1.35] tracking-[-0.012em] md:text-[2rem]">
                {about.lead}
              </p>

              <ol
                aria-label="A short account of my interests and approach"
                className="about-thread mt-10"
              >
                {about.paragraphs.map((paragraph, index) => (
                  <li key={paragraph} className="about-thread__entry">
                    <span className="about-thread__index" aria-hidden="true">
                      0{index + 1}
                    </span>
                    <span className="about-thread__node" aria-hidden="true" />
                    <p className="text-base leading-relaxed t-muted md:text-[1.0625rem]">
                      {paragraph}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      <section
        data-world="intro"
        data-header-theme="dark"
        aria-label="Operating principle"
        className="statement-band world relative overflow-hidden"
      >
        <div
          className="bg-grain pointer-events-none absolute inset-0 opacity-20 mix-blend-overlay"
          aria-hidden="true"
        />
        <div className="shell relative py-20 md:py-28">
          <p className="eyebrow flex items-center gap-3 text-[var(--text-secondary)]">
            <span className="h-px w-8 bg-[var(--copper-highlight)]" aria-hidden="true" />
            The operating principle
          </p>
          <ScrollWords
            text={profile.centralMessage}
            accentFrom="Then"
            className="mt-6 max-w-6xl font-display text-[clamp(2rem,5.2vw,4.9rem)] font-semibold uppercase leading-[1.02] tracking-[-0.035em] text-[var(--text-primary)]"
          />
        </div>
      </section>
    </>
  )
}
