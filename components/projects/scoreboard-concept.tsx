import { cn } from '@/lib/utils'

const balls = [
  { label: '1', tone: 'neutral' },
  { label: '4', tone: 'lime' },
  { label: 'W', tone: 'amber' },
  { label: '2', tone: 'neutral' },
  { label: '6', tone: 'lime' },
  { label: '•', tone: 'neutral' },
]

// Illustrative demo momentum points (purely visual, fictional match).
const momentumPoints = '0,44 26,38 52,41 78,29 104,33 130,22 156,28 182,16 208,21 234,11 260,14'

export function ScoreboardConcept() {
  return (
    <div className="khelyug-board flex h-full min-w-0 flex-col justify-between overflow-hidden border border-[#89949B]/26 bg-[#101418]/96 p-4 md:p-5">
      {/* Match Identity Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#89949B]/22 pb-3">
        <p className="eyebrow flex items-center gap-2 text-[#EDF0E9]">
          <span className="khelyug-live size-1.5 rounded-full bg-[#C2D68A]" aria-hidden="true" />
          Match OS · Broadcast Board
        </p>
        <span className="border border-[#78966A]/45 bg-[#1D252B]/85 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.16em] text-[#C2D68A]">
          T20 Final · Innings 2 · Demo
        </span>
      </div>

      {/* Opposing Teams & Dominant Score Readout */}
      <div className="my-4 grid min-w-0 gap-4 sm:grid-cols-[1.25fr_1fr] sm:items-end">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em]">
            <span className="inline-flex items-center gap-1.5 text-[#EDF0E9]">
              <span className="size-1.5 bg-[#C2D68A]" aria-hidden="true" />
              Titans
            </span>
            <span className="text-[#89949B]/70">vs</span>
            <span className="inline-flex items-center gap-1.5 text-[#89949B]">
              <span className="size-1.5 bg-[#D5A45D]" aria-hidden="true" />
              Strikers
            </span>
          </div>
          <p className="mt-1.5 font-display text-[clamp(3rem,5.2vw,4.8rem)] font-extrabold leading-[0.88] tracking-[-0.05em] text-[#EDF0E9] tabular-nums">
            148<span className="text-[#D5A45D]">/4</span>
          </p>
          <p className="mt-2 font-mono text-[11px] text-[#89949B] tabular-nums">
            18.2 ov · CRR <span className="text-[#EDF0E9]">8.07</span> · Target{' '}
            <span className="text-[#EDF0E9]">172</span>
          </p>
        </div>

        {/* Ball-by-ball current over */}
        <div className="min-w-0 border-t border-[#89949B]/22 pt-3 sm:border-l sm:border-t-0 sm:pl-4 sm:pt-0">
          <div className="flex items-center justify-between gap-2 font-mono text-[9.5px] uppercase tracking-[0.16em]">
            <span className="text-[#89949B]">This Over · 19th</span>
            <span className="text-[#C2D68A]">Live Sim</span>
          </div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {balls.map((ball, index) => (
              <span
                key={`${ball.label}-${index}`}
                className={cn(
                  'scoreboard-ball',
                  ball.tone === 'amber'
                    ? 'border-[#D5A45D]/70 bg-[#D5A45D]/14 text-[#D5A45D]'
                    : ball.tone === 'lime'
                      ? 'border-[#78966A]/75 bg-[#78966A]/18 text-[#C2D68A]'
                      : 'border-[#89949B]/28 bg-[#1D252B]/65 text-[#89949B]',
                )}
              >
                {ball.label}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Match Progress Bar + Mini Run-Progression Timeline */}
      <div className="border-t border-[#89949B]/22 pt-3">
        <div className="grid min-w-0 gap-3 sm:grid-cols-[1.2fr_1fr] sm:items-end">
          <div className="min-w-0">
            <div className="flex items-center justify-between gap-2 font-mono text-[9.5px] uppercase tracking-[0.14em]">
              <span className="text-[#EDF0E9]">Chase Progress</span>
              <span className="text-[#D5A45D]">Need 24 off 10</span>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden bg-[#1D252B]">
              <div className="khelyug-chase-line h-full w-[86%] bg-gradient-to-r from-[#78966A] via-[#C2D68A] to-[#D5A45D]" />
            </div>
          </div>

          <div className="min-w-0">
            <svg
              viewBox="0 0 260 52"
              preserveAspectRatio="none"
              className="h-8 w-full overflow-visible"
              aria-hidden="true"
            >
              <line x1="0" y1="48" x2="260" y2="48" stroke="rgba(137,148,155,0.22)" strokeWidth="1" />
              <polyline
                points={momentumPoints}
                fill="none"
                stroke="#C2D68A"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              <circle cx="156" cy="28" r="2.8" fill="#EDF0E9" />
              <circle cx="234" cy="11" r="3.1" fill="#D5A45D" />
            </svg>
            <div className="flex justify-between font-mono text-[8.5px] uppercase tracking-[0.12em] text-[#89949B]">
              <span>Ov 01</span>
              <span>Momentum (Demo)</span>
              <span>18.2</span>
            </div>
          </div>
        </div>

        <p className="mt-2.5 font-mono text-[9px] uppercase tracking-[0.14em] text-[#89949B]/80">
          Illustrative demo data — fictional match state, not live platform activity.
        </p>
      </div>
    </div>
  )
}
