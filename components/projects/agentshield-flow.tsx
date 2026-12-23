'use client'

import { useState } from 'react'
import type { CSSProperties } from 'react'
import { Check, X } from 'lucide-react'

function Connector() {
  return (
    <div className="relative mx-auto flex h-8 w-full items-center justify-center" aria-hidden="true">
      <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-white/15" />
      <span className="flow-packet flow-packet--red" />
      <span className="flow-packet flow-packet--silver" />
    </div>
  )
}

function CallCard({
  label,
  tool,
  note,
  provenance,
  tone,
  active,
}: {
  label: string
  tool: string
  note: string
  provenance: string
  tone: 'accent' | 'alert'
  active: boolean
}) {
  return (
    <div className="flow-card p-3" data-tone={tone} data-active={active}>
      <div className="flex items-center justify-between gap-2">
        <p className="eyebrow t-muted">{label}</p>
        <span className="flow-dot size-1.5 rounded-full" aria-hidden="true" />
      </div>
      <p className="mt-2 font-mono text-[11.5px] leading-snug text-[var(--text-primary)]">{tool}</p>
      <p className="mt-1.5 text-[11px] leading-relaxed t-muted">{note}</p>
      <p className="flow-tone mt-2.5 text-[9.5px] font-semibold uppercase tracking-[0.16em]">
        {provenance}
      </p>
    </div>
  )
}

function Outcome({
  decision,
  result,
  detail,
  tone,
  icon,
  active,
}: {
  decision: string
  result: string
  detail: string
  tone: 'accent' | 'alert'
  icon: 'check' | 'x'
  active: boolean
}) {
  return (
    <div className="flow-card p-3.5" data-tone={tone} data-active={active}>
      <div className="flex items-center gap-2">
        <span className="flow-tone flex size-5 shrink-0 items-center justify-center border border-current">
          {icon === 'check' ? (
            <Check className="size-3" aria-hidden="true" />
          ) : (
            <X className="size-3" aria-hidden="true" />
          )}
        </span>
        <p className="flow-tone font-display text-sm font-bold uppercase tracking-[0.08em]">
          {decision}
        </p>
        <p className="ml-auto text-[11px] font-medium text-[var(--text-primary)]">{result}</p>
      </div>
      <p className="mt-2 text-[11px] leading-relaxed t-muted">{detail}</p>
    </div>
  )
}

export function AgentShieldFlow() {
  const checks = ['Provenance tracking', 'Taint analysis', 'Information-flow policy']
  const [selectedPath, setSelectedPath] = useState<'trusted' | 'untrusted'>('untrusted')

  return (
    <div
      className="agentshield-flow relative overflow-hidden border border-[var(--world-line)] bg-[#111416]/88 backdrop-blur-sm"
      data-selected={selectedPath}
    >
      <div className="flex items-center justify-between gap-3 border-b border-[var(--world-line)] px-4 py-3">
        <p className="eyebrow text-[var(--text-secondary)]">Runtime pipeline — concept diagram</p>
        <span className="eyebrow text-[var(--world-accent)]">Illustrative</span>
      </div>

      <div className="px-4 py-5 md:px-6 md:py-5">
        <div
          className="mb-4 flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Select a tool-call path to inspect"
        >
          <button
            type="button"
            aria-pressed={selectedPath === 'trusted'}
            onClick={() => setSelectedPath('trusted')}
            className="flow-path-button px-2.5 py-1.5 text-[9px] font-semibold uppercase tracking-[0.12em] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--world-accent)]"
          >
            Inspect trusted call
          </button>
          <button
            type="button"
            aria-pressed={selectedPath === 'untrusted'}
            onClick={() => setSelectedPath('untrusted')}
            className="flow-path-button px-2.5 py-1.5 text-[9px] font-semibold uppercase tracking-[0.12em] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--world-alert)]"
          >
            Inspect untrusted call
          </button>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <CallCard
            label="Call A"
            tool="summarise_page(url)"
            note="Arguments come from a trusted user prompt."
            provenance="Provenance · trusted"
            tone="accent"
            active={selectedPath === 'trusted'}
          />
          <CallCard
            label="Call B"
            tool="send_email(to, body)"
            note="Recipient is pulled from an untrusted web page."
            provenance="Provenance · untrusted"
            tone="alert"
            active={selectedPath === 'untrusted'}
          />
        </div>

        <Connector />

        <div
          className="relative overflow-hidden border p-3.5 md:p-4"
          style={
            {
              borderColor: 'color-mix(in oklab, var(--world-accent) 38%, transparent)',
              background: 'rgba(10, 22, 38, 0.82)',
            } as CSSProperties
          }
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-display text-sm font-semibold uppercase tracking-[0.05em]">
              AgentShield runtime
            </p>
            <p className="eyebrow text-[var(--world-accent)]">Pre-execution check</p>
          </div>
          <div className="mt-3 grid gap-2 sm:grid-cols-3">
            {checks.map((check, index) => (
              <div
                key={check}
                className="flex items-center gap-2 border border-[var(--world-line)] bg-white/[0.03] px-2.5 py-2"
              >
                <span className="flex size-5 shrink-0 items-center justify-center border border-[var(--world-line)] text-[9px] font-semibold text-[var(--world-accent)]">
                  0{index + 1}
                </span>
                <span className="text-[11px] font-medium leading-tight">{check}</span>
              </div>
            ))}
          </div>
        </div>

        <Connector />

        <div className="grid gap-3 sm:grid-cols-2">
          <Outcome
            decision="Allow"
            result="Tool executes"
            detail="Call A — clean arguments pass every check and reach the tool."
            tone="accent"
            icon="check"
            active={selectedPath === 'trusted'}
          />
          <Outcome
            decision="Block"
            result="Never executes"
            detail="Call B — the tainted recipient is stopped before the tool call."
            tone="alert"
            icon="x"
            active={selectedPath === 'untrusted'}
          />
        </div>
      </div>
    </div>
  )
}
