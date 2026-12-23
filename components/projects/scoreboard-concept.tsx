import { cn } from '@/lib/utils'

const balls = [
  { label: '1', tone: 'neutral' },
  { label: '4', tone: 'accent' },
  { label: 'W', tone: 'alert' },
  { label: '2', tone: 'neutral' },
  { label: '6', tone: 'accent' },
  { label: '•', tone: 'neutral' },
]

export function ScoreboardConcept() {
  return (
    <div>
      <div className="scoreboard relative overflow-hidden border border-[var(--world-line)] shadow-[0_34px_80px_-30px_rgba(0,0,0,0.9)]">
        <div className="flex items-center justify-between gap-3 border-b border-[var(--world-line)] px-4 py-3">
          <p className="eyebrow flex items-center gap-2 text-[var(--titanium)]">
            <span className="khelyug-live size-1.5 rounded-full bg-[var(--world-accent)]" />
            Match OS — concept interface
          </p>
          <p className="eyebrow hidden t-muted sm:block">T20 · Final</p>
        </div>

        <div className="grid gap-5 p-4 sm:grid-cols-[1.35fr_1fr] md:p-5">
          <div>
            <div className="flex items-baseline justify-between gap-3">
              <p className="font-display text-sm font-semibold uppercase tracking-[0.05em] text-[var(--text-primary)]">
                Titans
              </p>
              <p className="eyebrow t-muted">Innings 2</p>
            </div>
            <p className="mt-1.5 font-display text-5xl font-extrabold leading-none tracking-[-0.045em] text-[var(--liquid-silver)] md:text-6xl">
              148<span className="t-accent">/4</span>
            </p>
            <p className="mt-2 text-xs text-[var(--text-secondary)]">
              18.2 ov <span className="opacity-50">·</span> CRR 8.07{' '}
              <span className="opacity-50">·</span> Target 172
            </p>

            <div className="scoreboard-card mt-4 border border-[var(--world-line)] p-3">
              <div className="flex items-center justify-between gap-2 text-[10px] uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                <span>Strikers</span>
                <span>Need 24 off 10</span>
              </div>
              <div className="mt-2 h-1 w-full bg-white/10">
                <div className="h-full w-[58%] bg-[var(--world-accent)]" />
              </div>
            </div>
          </div>

          <div>
            <p className="eyebrow t-muted">This over</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {balls.map((ball) => (
                <span
                  key={ball.label}
                  className={cn(
                    'scoreboard-ball',
                    ball.tone === 'alert'
                      ? 'border-[var(--copper-highlight)]/60 bg-[var(--burnt-copper)]/14 text-[var(--copper-highlight)]'
                      : ball.tone === 'accent'
                        ? 'border-[var(--world-accent)]/70 bg-[var(--world-accent)]/10 text-[var(--world-accent)]'
                        : 'text-[var(--text-primary)]',
                  )}
                >
                  {ball.label}
                </span>
              ))}
            </div>

            <div className="scoreboard-card mt-4 border border-[var(--world-line)] p-3">
              <p className="eyebrow t-muted">Score engine</p>
              <p className="mt-1.5 text-sm font-medium leading-snug text-[var(--text-primary)]">
                Ball-by-ball · shared across formats
              </p>
            </div>
          </div>
        </div>
      </div>
      <p className="mt-2.5 text-[10px] uppercase tracking-[0.16em] t-muted">
        Concept interface — illustrative, not an actual product screenshot.
      </p>
    </div>
  )
}
