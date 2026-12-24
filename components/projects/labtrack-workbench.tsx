'use client'

import { useCallback, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from 'react'
import { ShieldCheck } from 'lucide-react'
import { labtrack } from '@/lib/portfolio-data'

type WorkbenchTab = 'pipeline' | 'rubric' | 'safeguards'

const tabs: { id: WorkbenchTab; label: string }[] = [
  { id: 'pipeline', label: 'Pipeline' },
  { id: 'rubric', label: 'Rubric' },
  { id: 'safeguards', label: 'Safeguards' },
]

const rubricComponents = [
  {
    label: 'Correctness',
    note: 'Sandboxed Judge0 execution checks',
    bar: 'w-4/5',
    color: 'bg-[#65B8A7]',
  },
  {
    label: 'Code Quality & Annotations',
    note: 'Structure, readability & inline notes',
    bar: 'w-3/5',
    color: 'bg-[#6478B8]',
  },
  {
    label: 'Logic Defense & Declaration',
    note: 'Conceptual reasoning & AI-use note',
    bar: 'w-2/3',
    color: 'bg-[#A9A9DB]',
  },
  {
    label: 'Similarity Triage',
    note: 'Token winnowing + boilerplate filter',
    bar: 'w-1/2',
    color: 'bg-[#8C9AA5]',
  },
]

const histogramShape = [18, 34, 58, 86, 68, 42, 24]

export function LabTrackWorkbench() {
  const [activeTab, setActiveTab] = useState<WorkbenchTab>('pipeline')
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])

  const onTabKeyDown = useCallback((event: ReactKeyboardEvent<HTMLButtonElement>, index: number) => {
    const keys = ['ArrowLeft', 'ArrowRight', 'Home', 'End']
    if (!keys.includes(event.key)) return
    event.preventDefault()

    let next = index
    if (event.key === 'ArrowRight') next = (index + 1) % tabs.length
    else if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = tabs.length - 1

    setActiveTab(tabs[next].id)
    tabRefs.current[next]?.focus()
  }, [])

  return (
    <div className="labtrack-workbench relative min-w-0 overflow-hidden border border-[#8C9AA5]/28 bg-[#101923]/96">
      {/* Top Evaluation Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#8C9AA5]/24 bg-[#1B2834]/82 px-4 py-2.5">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="size-1.5 shrink-0 bg-[#6478B8]" aria-hidden="true" />
          <p className="eyebrow truncate text-[#E8E5DC]">
            Evaluation Workbench · Illustrative Demo
          </p>
        </div>
        <div className="flex items-center gap-1.5" role="tablist" aria-label="LabTrack workbench views">
          {tabs.map((tab, index) => {
            const selected = activeTab === tab.id
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[index] = el
                }}
                type="button"
                role="tab"
                id={`labtrack-tab-${tab.id}`}
                aria-selected={selected}
                aria-controls={`labtrack-panel-${tab.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveTab(tab.id)}
                onKeyDown={(event) => onTabKeyDown(event, index)}
                className="labtrack-tab px-2.5 py-1 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A9A9DB]"
              >
                {tab.label}
              </button>
            )
          })}
        </div>
      </div>

      <div className="p-4 md:p-5">
        {activeTab === 'pipeline' && (
          <div id="labtrack-panel-pipeline" role="tabpanel" aria-labelledby="labtrack-tab-pipeline">
            {/* Code Submission Editor Anchor + Sandbox Status */}
            <div className="mb-3 overflow-hidden border border-[#8C9AA5]/24 bg-[#0D141D] font-mono text-[10.5px] leading-[1.6]">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#8C9AA5]/20 bg-[#1B2834]/90 px-3 py-1.5 text-[9px] uppercase tracking-[0.14em]">
                <span className="text-[#E8E5DC]">
                  submission.cpp{' '}
                  <span className="text-[#8C9AA5]">· DSA Lab 06 (Demo)</span>
                </span>
                <span className="inline-flex items-center gap-1.5 text-[#65B8A7]">
                  <span className="size-1.5 rounded-full bg-[#65B8A7]" aria-hidden="true" />
                  Sandbox: Judge0 · Isolated
                </span>
              </div>
              <pre className="overflow-x-auto px-3 py-2 text-[#8C9AA5]">
                <span className="block">
                  <span className="text-[#8C9AA5]/55">01  </span>
                  <span className="text-[#6478B8]">int</span>{' '}
                  <span className="text-[#A9A9DB]">twoSum</span>(
                  <span className="text-[#6478B8]">const</span>{' '}
                  <span className="text-[#E8E5DC]">vector</span>&lt;int&gt;&amp; nums) {'{'}
                </span>
                <span className="block">
                  <span className="text-[#8C9AA5]/55">02  </span>
                  <span className="text-[#8C9AA5]/75">  // Executed in isolated Judge0 container</span>
                </span>
                <span className="block">
                  <span className="text-[#8C9AA5]/55">03  </span>
                  <span className="text-[#6478B8]">  return</span>{' '}
                  <span className="text-[#65B8A7]">solve</span>(nums);
                  <span
                    className="labtrack-cursor ml-1 inline-block h-[11px] w-[5px] bg-[#A9A9DB] align-middle"
                    aria-hidden="true"
                  />
                </span>
              </pre>
            </div>

            {/* Academic Integrity Micro-Strip: AI Declaration + Structural Similarity */}
            <div className="mb-3 grid min-w-0 gap-2 sm:grid-cols-2">
              <div className="flex min-w-0 items-center justify-between gap-2 border border-[#A9A9DB]/30 bg-[#1B2834]/58 px-3 py-1.5 font-mono text-[9px]">
                <span className="uppercase tracking-[0.12em] text-[#A9A9DB]">
                  AI-Use Declaration
                </span>
                <span className="truncate text-[#E8E5DC]/85">Socratic · Attributed (demo)</span>
              </div>
              <div className="flex min-w-0 items-center justify-between gap-2 border border-[#6478B8]/35 bg-[#1B2834]/58 px-3 py-1.5 font-mono text-[9px]">
                <span className="uppercase tracking-[0.12em] text-[#6478B8]">
                  Similarity Review
                </span>
                <span className="truncate text-[#E8E5DC]/85">Winnowing aid · Not proof</span>
              </div>
            </div>

            {/* 4-Stage Evaluation Pipeline */}
            <ol className="grid gap-2 sm:grid-cols-2">
              {labtrack.pipeline.map((stage) => (
                <li
                  key={stage.step}
                  className="border border-[#8C9AA5]/22 bg-[#16212D]/90 p-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-semibold tracking-[0.16em] text-[#6478B8]">
                      {stage.step}
                    </span>
                    {stage.step === '02' && (
                      <span className="border border-[#65B8A7]/45 bg-[#65B8A7]/12 px-1.5 py-0.5 font-mono text-[8.5px] uppercase tracking-[0.14em] text-[#65B8A7]">
                        Isolated
                      </span>
                    )}
                    {stage.step === '03' && (
                      <span className="border border-[#A9A9DB]/40 bg-[#A9A9DB]/10 px-1.5 py-0.5 font-mono text-[8.5px] uppercase tracking-[0.14em] text-[#A9A9DB]">
                        Triage aid
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 font-display text-xs font-semibold uppercase tracking-[0.04em] text-[#E8E5DC]">
                    {stage.label}
                  </p>
                  <p className="mt-1 text-[11px] leading-relaxed text-[#8C9AA5]">{stage.detail}</p>
                </li>
              ))}
            </ol>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#8C9AA5]/22 pt-2.5 font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#8C9AA5]">
              <span>Auth &amp; state: MySQL</span>
              <span className="text-[#E8E5DC]/85">Exports: RFC 4180 CSV · Print ledger</span>
            </div>
          </div>
        )}

        {activeTab === 'rubric' && (
          <div id="labtrack-panel-rubric" role="tabpanel" aria-labelledby="labtrack-tab-rubric">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="eyebrow text-[#8C9AA5]">Multi-component scoring &amp; distribution motif</p>
              <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#A9A9DB]">
                Moderation Ledger · Demo
              </span>
            </div>
            <ul className="mt-3 space-y-2.5">
              {rubricComponents.map((item) => (
                <li
                  key={item.label}
                  className="border border-[#8C9AA5]/22 bg-[#1B2834]/65 px-3 py-2.5"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                    <span className="text-xs font-medium text-[#E8E5DC]">{item.label}</span>
                    <span className="text-[10px] text-[#8C9AA5]">{item.note}</span>
                  </div>
                  <div className="mt-2 h-1 w-full bg-[#101923]" aria-hidden="true">
                    <div className={`h-full ${item.color} opacity-85 ${item.bar}`} />
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-3.5 border border-[#8C9AA5]/22 bg-[#1B2834]/55 p-3">
              <div className="flex items-center justify-between gap-2">
                <span className="eyebrow text-[#8C9AA5]">Cohort score distribution motif</span>
                <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#65B8A7]">
                  Illustrative
                </span>
              </div>
              <div className="mt-3 flex h-12 items-end gap-1.5" aria-hidden="true">
                {histogramShape.map((height, index) => (
                  <span
                    key={index}
                    className={`flex-1 border-t ${
                      index === 3
                        ? 'border-[#65B8A7] bg-[#65B8A7]/26'
                        : 'border-[#A9A9DB]/65 bg-[#6478B8]/26'
                    }`}
                    style={{ height: `${height}%` }}
                  />
                ))}
              </div>
            </div>
            <p className="mt-2.5 font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#8C9AA5]">
              Illustrative structure only — not real student marks or cohort data.
            </p>
          </div>
        )}

        {activeTab === 'safeguards' && (
          <div id="labtrack-panel-safeguards" role="tabpanel" aria-labelledby="labtrack-tab-safeguards">
            <ul className="space-y-2.5">
              {labtrack.safeguards.map((item, idx) => (
                <li
                  key={item.title}
                  className="flex gap-3 border border-[#8C9AA5]/22 bg-[#1B2834]/68 p-3"
                >
                  <ShieldCheck
                    className={`mt-0.5 size-4 shrink-0 ${
                      idx === 1 ? 'text-[#A9A9DB]' : 'text-[#65B8A7]'
                    }`}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-semibold text-[#E8E5DC]">{item.title}</p>
                    <p className="mt-1 text-[11px] leading-relaxed text-[#8C9AA5]">{item.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  )
}
