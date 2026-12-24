'use client'

import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight, Award, Compass, Trophy } from 'lucide-react'
import {
  beyond,
  certifications,
  hackathons,
  milestones,
  research,
} from '@/lib/portfolio-data'
import { ChapterMark } from '@/components/chapter-mark'
import { CountUp } from '@/components/count-up'

type MilestoneGroup = 'all' | 'hackathons' | 'credentials' | 'leadership-sports'

const groupFilters: { id: MilestoneGroup; label: string }[] = [
  { id: 'all', label: 'All Milestones' },
  { id: 'hackathons', label: 'Hackathons & Innovation' },
  { id: 'credentials', label: 'Research & Certifications' },
  { id: 'leadership-sports', label: 'Leadership & Sports' },
]

export function Achievements() {
  const [group, setGroup] = useState<MilestoneGroup>('all')
  const reduceMotion = useReducedMotion()

  const showHackathons = group === 'all' || group === 'hackathons'
  const showCredentials = group === 'all' || group === 'credentials'
  const showLeadershipSports = group === 'all' || group === 'leadership-sports'

  return (
    <section
      id="achievements"
      data-world="achievements"
      data-header-theme="dark"
      aria-labelledby="achievements-title"
      className="world relative overflow-hidden border-t border-[var(--world-line)]"
    >
      <div className="achievements-stage pointer-events-none absolute inset-0" aria-hidden="true">
        <span className="achievements-spotlight" />
      </div>

      <span
        aria-hidden="true"
        className="achievements-numeral pointer-events-none absolute right-6 top-16 select-none font-display font-extrabold leading-none lg:right-14 lg:top-14"
      >
        06
      </span>

      <div className="shell relative z-10 py-24 md:py-32">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--world-line)] pb-4">
          <ChapterMark index="06" label="Milestones & Recognition" />
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#AEB4B7]">
            Verified Exhibition · Selected Records
          </p>
        </div>

        {/* Opening Statement */}
        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <motion.h2
              id="achievements-title"
              initial={reduceMotion ? undefined : { opacity: 0, y: 20 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-[clamp(2.2rem,5.2vw,4.9rem)] font-bold uppercase leading-[0.95] tracking-[-0.04em] text-[#E8E8E3]"
            >
              Milestones
              <br />
              <span className="text-[#C58A68]">&amp; Recognition</span>
            </motion.h2>
          </div>

          <p className="max-w-sm border-l border-[#A65E3F]/65 pl-4 text-sm leading-relaxed text-[#AEB4B7] md:text-[15px] lg:col-span-4 lg:col-start-9 lg:pb-1.5">
            Every milestone represents a step in learning, building, competing and contributing.
          </p>
        </div>

        {/* Category Tabs */}
        <div
          className="mt-10 flex flex-wrap items-center gap-2 border-y border-[var(--world-line)] py-4"
          role="group"
          aria-label="Filter milestone categories"
        >
          {groupFilters.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={group === item.id}
              onClick={() => setGroup(item.id)}
              className="milestone-filter px-3.5 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.14em]"
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Chronological Progression Strip (Always visible overview) */}
        {group === 'all' && (
          <div className="mt-12">
            <ol
              aria-label="Chronological verified milestones"
              className="grid gap-px overflow-hidden border border-[var(--world-line)] bg-[var(--world-line)] sm:grid-cols-2 lg:grid-cols-3"
            >
              {milestones.map((item, idx) => (
                <motion.li
                  key={`${item.period}-${item.label}`}
                  initial={reduceMotion ? undefined : { opacity: 0, y: 14 }}
                  whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.52,
                    delay: idx * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group flex flex-col justify-between bg-[#0D1012] p-5 transition-colors hover:bg-[#14181B]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#C58A68]">
                      {item.period}
                    </span>
                    <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#666E70]">
                      M0{idx + 1}
                    </span>
                  </div>
                  <p className="mt-3 font-display text-base font-semibold tracking-[-0.02em] text-[#E8E8E3]">
                    {item.label}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#93999A]">{item.detail}</p>
                </motion.li>
              ))}
            </ol>
          </div>
        )}

        {/* Category 01 — Hackathons & Innovation (Featured Exhibition Plates) */}
        {showHackathons && (
          <div className="mt-16">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--world-line)] pb-4">
              <div>
                <p className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#C58A68]">
                  Category 01
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-semibold tracking-[-0.025em] text-[#E8E8E3] md:text-3xl">
                  Hackathons &amp; Innovation
                </h3>
              </div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#93999A]">
                02 Exhibition Plates
              </p>
            </div>

            <div className="achievement-timeline mt-8 space-y-6">
              <motion.div
                aria-hidden="true"
                initial={reduceMotion ? undefined : { scaleY: 0 }}
                whileInView={reduceMotion ? undefined : { scaleY: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="achievement-timeline__line origin-top"
              />

              <ol className="space-y-6">
                {hackathons.map((hackathon, idx) => {
                  const isFeatured = idx === 0
                  return (
                    <motion.li
                      key={hackathon.name}
                      initial={reduceMotion ? undefined : { opacity: 0, y: 22 }}
                      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{
                        duration: 0.65,
                        delay: idx * 0.1,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className={`achievement-timeline__item relative overflow-hidden border p-6 md:p-9 ${
                        isFeatured
                          ? 'achievement-panel achievement-panel--featured border-[#A65E3F]/42'
                          : 'achievement-panel border-[#AEB4B7]/22 lg:ml-14'
                      }`}
                    >
                      <div className="achievement-sweep pointer-events-none" aria-hidden="true" />
                      <div className="relative z-10 grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
                        <div className="lg:col-span-6">
                          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#AEB4B7]">
                            <Trophy
                              className={`size-3.5 ${
                                isFeatured ? 'text-[#C58A68]' : 'text-[#AEB4B7]'
                              }`}
                              aria-hidden="true"
                            />
                            <span>{isFeatured ? 'Featured Milestone' : 'Participation'}</span>
                            <span className="opacity-40">·</span>
                            <span>Project — {hackathon.project}</span>
                          </div>

                          <h4
                            className={`mt-4 font-display font-bold leading-tight tracking-[-0.03em] text-[#E8E8E3] ${
                              isFeatured ? 'text-2xl md:text-4xl' : 'text-2xl md:text-3xl'
                            }`}
                          >
                            {hackathon.name}
                          </h4>

                          <div className="mt-4 flex flex-wrap items-center gap-2">
                            <span
                              className={`px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] ${
                                isFeatured
                                  ? 'achievement-accent'
                                  : 'border border-[#AEB4B7]/35 bg-[#AEB4B7]/10 text-[#E5E8E7]'
                              }`}
                            >
                              {hackathon.achievement}
                            </span>
                            {hackathon.team && (
                              <span className="border border-[#AEB4B7]/28 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#AEB4B7]">
                                Team {hackathon.team}
                              </span>
                            )}
                            {hackathon.pending && (
                              <span className="border border-[#AEB4B7]/22 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#93999A]">
                                Result not announced
                              </span>
                            )}
                          </div>

                          <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#AEB4B7] md:text-[0.95rem]">
                            {hackathon.context}
                          </p>
                        </div>

                        <div className="lg:col-span-6">
                          <div className="grid gap-y-5 border-t border-[#AEB4B7]/18 pt-5 sm:auto-cols-fr sm:grid-flow-col sm:gap-x-6 lg:border-t-0 lg:pt-0">
                            {hackathon.scale.map((stat) => (
                              <div
                                key={stat.label}
                                className="sm:border-l sm:border-[#AEB4B7]/18 sm:pl-5 sm:first:border-l-0 sm:first:pl-0"
                              >
                                <p
                                  className={
                                    stat.emphasis === 'numeric'
                                      ? 'font-display text-4xl font-semibold leading-none tracking-[-0.035em] text-[#E5E8E7] md:text-5xl'
                                      : `font-display text-[clamp(1.45rem,2.4vw,2.35rem)] font-semibold leading-none tracking-[-0.03em] ${
                                          isFeatured ? 'text-[#C58A68]' : 'text-[#E8E8E3]'
                                        }`
                                  }
                                >
                                  {stat.count !== undefined ? (
                                    <CountUp value={stat.count} suffix={stat.suffix ?? ''} />
                                  ) : (
                                    stat.value
                                  )}
                                </p>
                                <p className="mt-2.5 font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#93999A]">
                                  {stat.label}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.li>
                  )
                })}
              </ol>
            </div>
          </div>
        )}

        {/* Category 02 — Research & Certifications */}
        {showCredentials && (
          <div className="mt-20">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--world-line)] pb-4">
              <div>
                <p className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#C58A68]">
                  Category 02
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-semibold tracking-[-0.025em] text-[#E8E8E3] md:text-3xl">
                  Research &amp; Certifications
                </h3>
              </div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#93999A]">
                01 Publication · 04 Credentials
              </p>
            </div>

            {/* Linked Publication Plate */}
            <div className="mt-6 flex flex-col justify-between gap-4 border border-[#A65E3F]/36 bg-[#111416]/90 p-5 sm:flex-row sm:items-center md:p-6">
              <div>
                <p className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#C58A68]">
                  Published Paper · {research.paper.journalShort} · {research.paper.date}
                </p>
                <p className="mt-2 font-display text-lg font-semibold tracking-[-0.02em] text-[#E8E8E3] md:text-xl">
                  {research.paper.title}
                </p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#93999A]">
                  {research.paper.volume} · DOI {research.paper.doi}
                </p>
              </div>
              <a
                href="#research"
                className="inline-flex shrink-0 items-center gap-2 border border-[#A65E3F]/55 bg-[#A65E3F]/14 px-4 py-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#E8E8E3] transition-colors hover:border-[#C58A68] hover:bg-[#A65E3F]/28"
              >
                View in Research
                <span aria-hidden="true">↑</span>
              </a>
            </div>

            {/* Exhibition Ledger Rows for Certifications */}
            <ol className="mt-4">
              {certifications.map((certification, index) => (
                <li
                  key={certification.title}
                  className="cert-row group grid gap-2 border-b border-[var(--world-line)] py-5 md:grid-cols-12 md:items-center md:gap-6"
                >
                  <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#C58A68] md:col-span-1">
                    <Award className="size-3.5 shrink-0 opacity-75" aria-hidden="true" />
                    C0{index + 1}
                  </span>

                  <div className="md:col-span-5">
                    <p className="font-display text-base font-semibold leading-snug tracking-[-0.015em] text-[#E8E8E3] transition-colors group-hover:text-[#C58A68] md:text-lg">
                      {certification.title}
                    </p>
                    {certification.skills.length > 0 && (
                      <p className="mt-1 text-xs text-[#93999A]">
                        {certification.skills.join(' · ')}
                      </p>
                    )}
                  </div>

                  <p className="text-sm text-[#AEB4B7] md:col-span-3">{certification.provider}</p>

                  <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 md:col-span-3 md:flex-col md:items-end md:justify-center md:gap-1 md:text-right">
                    <p className="font-mono text-xs uppercase tracking-[0.1em] text-[#E8E8E3]">
                      {certification.issued}
                    </p>
                    {certification.credentialUrl ? (
                      <a
                        href={certification.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#C58A68] underline-offset-4 hover:underline"
                      >
                        Verify credential
                        <ArrowUpRight className="size-3.5" aria-hidden="true" />
                        <span className="sr-only">(opens in a new tab)</span>
                      </a>
                    ) : certification.credentialId ? (
                      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#93999A]">
                        ID {certification.credentialId}
                      </p>
                    ) : null}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        )}

        {/* Category 03 — Leadership & Sports */}
        {showLeadershipSports && (
          <div className="mt-20">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--world-line)] pb-4">
              <div>
                <p className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#C58A68]">
                  Category 03
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-semibold tracking-[-0.025em] text-[#E8E8E3] md:text-3xl">
                  Leadership &amp; Sports
                </h3>
              </div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#93999A]">
                Campus · Athletics · Cricket
              </p>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-12">
              {/* Campus Leadership Featured Plate */}
              <div className="flex flex-col justify-between border border-[#A65E3F]/32 bg-[#111416] p-6 md:col-span-7">
                <div>
                  <p className="flex items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#C58A68]">
                    <Compass className="size-3.5" aria-hidden="true" />
                    {beyond.leadership.kind} · {beyond.leadership.org}
                  </p>
                  <h4 className="mt-3 font-display text-2xl font-semibold tracking-[-0.025em] text-[#E8E8E3]">
                    {beyond.leadership.title}
                  </h4>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#AEB4B7]">
                    {beyond.leadership.description}
                  </p>
                </div>
                <p className="mt-5 border-t border-[var(--world-line)] pt-3 font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#93999A]">
                  {beyond.association.title} — {beyond.association.org}
                </p>
              </div>

              {/* Sports Representation Summary Plate */}
              <div className="flex flex-col justify-between border border-[#AEB4B7]/22 bg-[#0D1012] p-6 md:col-span-5">
                <div>
                  <p className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#AEB4B7]">
                    Sports Participation
                  </p>
                  <h4 className="mt-3 font-display text-xl font-semibold tracking-[-0.02em] text-[#E8E8E3]">
                    {beyond.cricket.title}
                  </h4>
                  <p className="mt-1 text-xs text-[#93999A]">{beyond.cricket.org}</p>

                  <dl className="mt-4 grid grid-cols-2 gap-3 border-y border-[var(--world-line)] py-3.5">
                    {beyond.cricket.stats.map((stat) => (
                      <div key={stat.label}>
                        <dt className="font-display text-2xl font-semibold leading-none text-[#C58A68]">
                          {stat.value}
                        </dt>
                        <dd className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-[#93999A]">
                          {stat.label}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <p className="mt-4 text-xs leading-relaxed text-[#AEB4B7]">
                  <span className="font-semibold text-[#E8E8E3]">{beyond.athletics.title}:</span>{' '}
                  {beyond.athletics.description}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
