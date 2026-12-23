import { academicProjects } from '@/lib/portfolio-data'
import { ChapterMark } from '@/components/chapter-mark'
import { cn } from '@/lib/utils'

const sentimentExamples = [
  { text: 'loved it', tone: 'pos' },
  { text: 'delivery was late', tone: 'neg' },
  { text: 'worth the wait', tone: 'pos' },
  { text: 'okay, I guess', tone: 'neu' },
] as const

const sourceA = [
  'function total(list) {',
  '  let sum = 0',
  '  for (const n of list)',
  '    sum += n',
  '  return sum',
  '}',
]

const sourceB = [
  'function addUp(items) {',
  '  let acc = 0',
  '  for (const x of items)',
  '    acc += x',
  '  return acc',
  '}',
]

function SentimentMotif() {
  return (
    <div className="lab-console border border-[var(--world-line)] bg-[#111416]/80 p-4">
      <p className="eyebrow t-muted">Motif — text to sentiment</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {sentimentExamples.map((example) => (
          <span
            key={example.text}
            className={cn(
              'inline-flex items-center gap-1.5 border px-2.5 py-1 text-[11px] font-medium',
              example.tone === 'pos'
                ? 'border-[var(--titanium)]/40 text-[var(--liquid-silver)]'
                : example.tone === 'neg'
                  ? 'border-[var(--copper-highlight)]/45 text-[var(--copper-highlight)]'
                  : 'border-[var(--world-line)] t-muted',
            )}
          >
            <span className="size-1 rounded-full bg-current" aria-hidden="true" />
            {example.text}
          </span>
        ))}
      </div>
      <div
        className="mt-4 h-1 w-full bg-gradient-to-r from-[var(--burnt-copper)] via-white/20 to-[var(--titanium)]"
        aria-hidden="true"
      />
      <div className="mt-2 flex justify-between text-[9px] uppercase tracking-[0.16em] t-muted">
        <span>Negative</span>
        <span>Neutral</span>
        <span>Positive</span>
      </div>
      <p className="mt-3 text-[10px] uppercase tracking-[0.14em] t-muted">
        Illustrative motif — not dataset output
      </p>
    </div>
  )
}

function PlagiarismMotif() {
  return (
    <div className="lab-console border border-[var(--world-line)] bg-[#111416]/80 p-4">
      <p className="eyebrow t-muted">Motif — source comparison</p>
      <div className="mt-3 grid grid-cols-2 gap-2 font-mono text-[10px] leading-relaxed">
        {[sourceA, sourceB].map((lines, column) => (
          <div key={column} className="overflow-hidden border border-[var(--world-line)]">
            <p className="border-b border-[var(--world-line)] px-2 py-1 text-[9px] uppercase tracking-[0.14em] t-muted">
              {column === 0 ? 'Source A' : 'Source B'}
            </p>
            <pre className="overflow-hidden p-1.5 text-[var(--text-primary)]">
              {lines.map((line, index) => (
                <span
                  key={`${column}-${index}`}
                  className={cn(
                    'block whitespace-pre px-1',
                    index >= 1 && index <= 4 && 'bg-white/[0.07]',
                  )}
                >
                  {line}
                </span>
              ))}
            </pre>
          </div>
        ))}
      </div>
      <p className="mt-3 text-[10px] uppercase tracking-[0.14em] t-muted">
        Illustrative motif — matching structure highlighted
      </p>
    </div>
  )
}

export function Experiments() {
  return (
    <section
      id="experiments"
      data-world="lab"
      data-header-theme="light"
      aria-labelledby="experiments-title"
      className="world relative overflow-hidden border-t border-[var(--world-line)]"
    >
      <div className="lab-stage pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="shell relative z-10 py-24 md:py-32">
        <ChapterMark index="04" label="Experiments & Academic Builds" />

        <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <h2
            id="experiments-title"
            className="max-w-3xl font-display text-[clamp(2rem,4.4vw,4.25rem)] font-semibold leading-[1.02] tracking-[-0.035em]"
          >
            Experiments & Academic <span className="t-accent">Builds.</span>
          </h2>
          <p className="max-w-sm text-sm leading-relaxed t-muted md:text-base">
            A quieter archive of classroom explorations — where questions about language,
            code, and machine learning became working studies.
          </p>
        </div>

        <div className="mt-12">
          {academicProjects.map((project) => (
            <article
              key={project.id}
              className="grid gap-6 border-t border-[var(--world-line)] py-9 lg:grid-cols-12 lg:gap-8"
            >
              <div className="lg:col-span-4">
                <p className="eyebrow t-muted">{project.category}</p>
                <h3 className="mt-3 font-display text-2xl font-semibold leading-tight tracking-[-0.025em] md:text-3xl">
                  {project.title}
                </h3>
                <p className="mt-2.5 text-xs uppercase tracking-[0.16em] t-accent">
                  {project.technology}
                </p>
              </div>

              <div className="lg:col-span-4">
                <p className="text-sm leading-relaxed t-muted md:text-base">
                  {project.description}
                </p>
                {project.linkedPaper && (
                  <a
                    href="#research"
                    className="mt-4 inline-flex items-center gap-2 text-sm font-medium underline decoration-[var(--world-accent)] underline-offset-4 transition-colors hover:t-accent"
                  >
                    Read the related paper
                    <span aria-hidden="true">↓</span>
                  </a>
                )}
              </div>

              <div className="lg:col-span-4">
                {project.id === 'sentiment' ? <SentimentMotif /> : <PlagiarismMotif />}
              </div>
            </article>
          ))}
          <div className="border-t border-[var(--world-line)]" />
        </div>
      </div>
    </section>
  )
}
