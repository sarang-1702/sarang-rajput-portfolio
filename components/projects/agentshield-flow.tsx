'use client'

import { useState } from 'react'
import { ArrowRight, Check, ShieldAlert, ShieldCheck, X } from 'lucide-react'

type ScenarioKey = 'trusted' | 'untrusted'

const scenarios = {
  trusted: {
    id: 'trusted' as const,
    label: 'Scenario A · Trusted Call',
    tool: 'summarise_page(url)',
    origin: 'User prompt (direct)',
    provenance: 'TRUSTED',
    taint: 'false',
    argKey: 'url',
    argValue: '"https://example.org/docs"',
    rule: 'allow_trusted_read_only',
    reason: 'All arguments originate from the trusted user prompt and satisfy information-flow policy.',
    outcome: 'ALLOWED' as const,
    outcomeSub: 'Tool invocation forwarded to executor',
    statusLabel: 'POLICY PASS',
  },
  untrusted: {
    id: 'untrusted' as const,
    label: 'Scenario B · Untrusted Call',
    tool: 'send_email(to, body)',
    origin: 'External web page content',
    provenance: 'UNTRUSTED',
    taint: 'true',
    argKey: 'to',
    argValue: '"external-recipient@untrusted.example"',
    rule: 'block_tainted_egress_arg',
    reason: 'Sensitive recipient argument carries untrusted taint across the egress policy boundary.',
    outcome: 'BLOCKED' as const,
    outcomeSub: 'Stopped deterministically before execution',
    statusLabel: 'TAINT BLOCK',
  },
}

const stages = [
  { id: 'agent', num: '01', label: 'AI Agent', sub: 'Invokes tool' },
  { id: 'call', num: '02', label: 'Tool Call', sub: 'Intercepted' },
  { id: 'inspect', num: '03', label: 'Arg Inspection', sub: 'Parsed fields' },
  { id: 'prov', num: '04', label: 'Provenance', sub: 'Origin tagged' },
  { id: 'policy', num: '05', label: 'Policy Gate', sub: 'Flow check' },
  { id: 'exec', num: '06', label: 'Execution', sub: 'Allow / Block' },
]

export function AgentShieldFlow() {
  const [scenarioKey, setScenarioKey] = useState<ScenarioKey>('untrusted')
  const active = scenarios[scenarioKey]
  const isUntrusted = scenarioKey === 'untrusted'

  return (
    <div
      className="as-shell min-w-0 overflow-hidden border border-[#71869B]/35 bg-[#0C1C32]/82"
      data-scenario={scenarioKey}
    >
      {/* Top Scenario & Telemetry Bar */}
      <div className="flex min-w-0 flex-wrap items-center justify-between gap-3 border-b border-[#71869B]/28 bg-[#07111F]/90 px-4 py-2.5">
        <div
          className="flex min-w-0 flex-wrap items-center gap-2"
          role="group"
          aria-label="Select illustrative runtime security scenario"
        >
          {(['trusted', 'untrusted'] as const).map((key) => {
            const selected = scenarioKey === key
            const isRisk = key === 'untrusted'
            return (
              <button
                key={key}
                type="button"
                aria-pressed={selected}
                onClick={() => setScenarioKey(key)}
                data-risk={isRisk ? 'true' : 'false'}
                className="as-toggle px-3 py-1.5 font-mono text-[9.5px] font-semibold uppercase tracking-[0.12em] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#36D9F5]"
              >
                {scenarios[key].label}
              </button>
            )
          })}
        </div>

        <div className="hidden min-w-0 items-center gap-4 font-mono text-[9px] uppercase tracking-[0.16em] text-[#71869B] xl:flex">
          <span>
            Runtime: <strong className="font-medium text-[#36D9F5]">Intercept</strong>
          </span>
          <span>
            Inspection: <strong className="font-medium text-[#EAF4FA]">Deterministic</strong>
          </span>
          <span>
            Policy:{' '}
            <strong className={isUntrusted ? 'font-medium text-[#FFB547]' : 'font-medium text-[#36D9F5]'}>
              {active.statusLabel}
            </strong>
          </span>
        </div>
      </div>

      {/* Dominant 6-Stage Execution Flow Pipeline */}
      <div className="p-3.5 md:p-4">
        <div className="flex items-center justify-between gap-2 pb-2.5 font-mono text-[9px] uppercase tracking-[0.16em] text-[#71869B]">
          <span>Runtime Execution Pipeline · Trust Boundary Enforced at Stage 05</span>
          <span className={isUntrusted ? 'text-[#FFB547]' : 'text-[#36D9F5]'}>
            {active.provenance}
          </span>
        </div>

        <ol className="grid min-w-0 grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
          {stages.map((stage, index) => {
            const isBoundary = stage.id === 'policy'
            const isRiskNode = isUntrusted && (stage.id === 'prov' || stage.id === 'policy' || stage.id === 'exec')
            const isLast = index === stages.length - 1
            return (
              <li
                key={stage.id}
                className={`as-stage-node relative flex min-w-0 flex-col justify-between border px-3 py-2.5 ${
                  isBoundary
                    ? isUntrusted
                      ? 'border-[#FFB547]/80 bg-[#1A1610]/65'
                      : 'border-[#36D9F5]/80 bg-[#071A2D]'
                    : isRiskNode
                      ? 'border-[#FFB547]/45 bg-[#121926]'
                      : 'border-[#71869B]/30 bg-[#07111F]/90'
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span
                    className={`font-mono text-[9px] tracking-[0.14em] ${
                      isRiskNode ? 'text-[#FFB547]' : 'text-[#36D9F5]'
                    }`}
                  >
                    {stage.num}
                  </span>
                  {!isLast && (
                    <ArrowRight
                      className={`hidden size-3 lg:block ${
                        isRiskNode ? 'text-[#FFB547]/70' : 'text-[#36D9F5]/65'
                      }`}
                      aria-hidden="true"
                    />
                  )}
                </div>

                <div className="mt-2 min-w-0">
                  <p className="truncate font-display text-[11px] font-semibold uppercase tracking-[0.04em] text-[#EAF4FA]">
                    {stage.label}
                  </p>
                  <p className="mt-0.5 truncate font-mono text-[9px] text-[#71869B]">
                    {stage.id === 'exec'
                      ? active.outcome
                      : stage.id === 'prov'
                        ? active.provenance
                        : stage.sub}
                  </p>
                </div>

                {/* Directional pulse bar */}
                <span
                  aria-hidden="true"
                  className={`as-flow-line mt-2.5 block h-[2px] w-full ${
                    isRiskNode ? 'bg-[#FFB547]/70' : 'bg-[#36D9F5]/55'
                  }`}
                />
              </li>
            )
          })}
        </ol>

        {/* Bottom Asymmetric Split: Structured Argument Inspection | Execution Decision */}
        <div className="mt-3.5 grid min-w-0 gap-3 lg:grid-cols-[1.28fr_0.92fr]">
          {/* Structured Argument Inspection Panel */}
          <div className="min-w-0 border border-[#71869B]/30 bg-[#07111F]/95 p-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#71869B]/22 pb-2">
              <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#EAF4FA]">
                Argument Inspection · Payload
              </span>
              <span
                className={`font-mono text-[9px] uppercase tracking-[0.14em] ${
                  isUntrusted ? 'text-[#FFB547]' : 'text-[#36D9F5]'
                }`}
              >
                taint = {active.taint}
              </span>
            </div>

            <dl className="mt-2.5 grid min-w-0 gap-1.5 font-mono text-[10.5px]">
              <div className="grid grid-cols-[5.6rem_minmax(0,1fr)] gap-2">
                <dt className="text-[#71869B]">tool</dt>
                <dd className="truncate text-[#EAF4FA]">{active.tool}</dd>
              </div>
              <div className="grid grid-cols-[5.6rem_minmax(0,1fr)] gap-2">
                <dt className="text-[#71869B]">arg.{active.argKey}</dt>
                <dd className={`truncate ${isUntrusted ? 'text-[#FFB547]' : 'text-[#36D9F5]'}`}>
                  {active.argValue}
                </dd>
              </div>
              <div className="grid grid-cols-[5.6rem_minmax(0,1fr)] gap-2">
                <dt className="text-[#71869B]">origin</dt>
                <dd className="truncate text-[#EAF4FA]">{active.origin}</dd>
              </div>
              <div className="grid grid-cols-[5.6rem_minmax(0,1fr)] gap-2">
                <dt className="text-[#71869B]">policy_rule</dt>
                <dd className="truncate text-[#71869B]">{active.rule}</dd>
              </div>
            </dl>
          </div>

          {/* Tool Execution Result Panel — Distinct ALLOWED / BLOCKED states */}
          <div className="flex min-w-0 flex-col justify-between border border-[#71869B]/30 bg-[#07111F]/95 p-3.5">
            <div className="flex items-center justify-between gap-2 border-b border-[#71869B]/22 pb-2">
              <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#EAF4FA]">
                Enforcement Decision
              </span>
              {isUntrusted ? (
                <ShieldAlert className="size-3.5 text-[#FFB547]" aria-hidden="true" />
              ) : (
                <ShieldCheck className="size-3.5 text-[#36D9F5]" aria-hidden="true" />
              )}
            </div>

            <div className="mt-2.5 grid min-w-0 grid-cols-2 gap-2">
              <div
                className={`border px-2.5 py-2 transition-opacity ${
                  !isUntrusted
                    ? 'border-[#36D9F5] bg-[#0C2538] opacity-100'
                    : 'border-[#71869B]/20 bg-[#07111F] opacity-35'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-[11px] font-bold uppercase tracking-[0.08em] text-[#36D9F5]">
                    Allowed
                  </span>
                  <Check className="size-3.5 text-[#36D9F5]" aria-hidden="true" />
                </div>
                <p className="mt-0.5 font-mono text-[8.5px] text-[#71869B]">Executes safely</p>
              </div>

              <div
                className={`border px-2.5 py-2 transition-opacity ${
                  isUntrusted
                    ? 'border-[#FFB547] bg-[#1F1A11] opacity-100'
                    : 'border-[#71869B]/20 bg-[#07111F] opacity-35'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-[11px] font-bold uppercase tracking-[0.08em] text-[#FFB547]">
                    Blocked
                  </span>
                  <X className="size-3.5 text-[#FFB547]" aria-hidden="true" />
                </div>
                <p className="mt-0.5 font-mono text-[8.5px] text-[#71869B]">Halted pre-exec</p>
              </div>
            </div>

            <p className="mt-2.5 text-[10.5px] leading-snug text-[#EAF4FA]/85" aria-live="polite">
              {active.reason}
            </p>
          </div>
        </div>

        <p className="mt-2.5 font-mono text-[8.5px] uppercase tracking-[0.14em] text-[#71869B]">
          Illustrative demo data — conceptual runtime flow, not live security test results or approval workflow.
        </p>
      </div>
    </div>
  )
}
