import { about, profile } from '@/lib/portfolio-data'
import { ChapterMark } from '@/components/chapter-mark'
import { ScrollWords } from '@/components/scroll-words'

export function About() {
  return (
    <>
      <section
        id="about"
        data-world="paper"
        data-header-theme="light"
        aria-labelledby="about-title"
        className="world relative overflow-hidden border-t border-[var(--world-line)]"
      >
        <div className="paper-grain pointer-events-none absolute inset-0" aria-hidden="true" />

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

              <div className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-2">
                {about.paragraphs.map((paragraph) => (
                  <div
                    key={paragraph}
                    className="border-t border-[var(--world-line)] pt-5"
                  >
                    <span
                      className="mb-4 block h-1 w-8 bg-[var(--world-accent)]"
                      aria-hidden="true"
                    />
                    <p className="text-base leading-relaxed t-muted md:text-[1.0625rem]">
                      {paragraph}
                    </p>
                  </div>
                ))}
              </div>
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
          <p className="eyebrow flex items-center gap-3 text-[#9fb0e0]">
            <span className="h-px w-8 bg-[#3f63ff]" aria-hidden="true" />
            The operating principle
          </p>
          <ScrollWords
            text={profile.centralMessage}
            accentFrom="Then"
            className="mt-6 max-w-6xl font-display text-[clamp(2rem,5.2vw,4.9rem)] font-semibold uppercase leading-[1.02] tracking-[-0.035em] text-[#f4f7ff]"
          />
        </div>
      </section>
    </>
  )
}
