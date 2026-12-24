'use client'

import { motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { research } from '@/lib/portfolio-data'
import { ChapterMark } from '@/components/chapter-mark'

const coverBars = [34, 52, 28, 66, 48, 82, 60, 44, 72, 96, 58, 40, 76, 52, 30]

export function Research() {
  const { paper } = research
  const reduceMotion = useReducedMotion()

  return (
    <section
      id="research"
      data-world="research"
      data-header-theme="dark"
      aria-labelledby="research-title"
      className="world relative overflow-hidden border-t border-[var(--world-line)]"
    >
      <div className="research-stage pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="research-grid" />
        <div className="research-grain" />
      </div>

      <span
        aria-hidden="true"
        className="research-index-ghost pointer-events-none absolute right-6 top-16 select-none font-display font-extrabold leading-none lg:right-14 lg:top-14"
      >
        05
      </span>

      <div className="shell relative z-10 py-24 md:py-32">
        {/* Archive Top Rail */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4">
          <ChapterMark index="05" label="Research Archive" />
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#AEB4B7]">
            Record · IJARSCT-22490 · {paper.date}
          </p>
        </div>

        <motion.div
          aria-hidden="true"
          initial={reduceMotion ? undefined : { scaleX: 0 }}
          whileInView={reduceMotion ? undefined : { scaleX: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="h-px w-full origin-left bg-gradient-to-r from-[#A65E3F] via-[#AEB4B7]/40 to-transparent"
        />

        {/* Opening Editorial Composition */}
        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <motion.h2
              id="research-title"
              initial={reduceMotion ? undefined : { opacity: 0, y: 20 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-[clamp(2.25rem,5.4vw,5.1rem)] font-bold uppercase leading-[0.94] tracking-[-0.04em] text-[#E5E8E7]"
            >
              Research
              <br />
              <span className="text-[#C58A68]">Technical Inquiry</span>
            </motion.h2>
          </div>
          <motion.p
            initial={reduceMotion ? undefined : { opacity: 0, y: 14 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-sm border-l border-[#A65E3F]/65 pl-4 text-sm leading-relaxed text-[#AEB4B7] md:text-[15px] lg:col-span-4 lg:pb-1.5"
          >
            Exploring ideas beyond implementation — investigating systems, patterns and the
            possibilities of applied technology.
          </motion.p>
        </div>

        {/* Main Publication Dossier (Ivory Editorial Sheet + Stacked Journal Cover) */}
        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-10">
          <motion.div
            initial={reduceMotion ? undefined : { opacity: 0, y: 24 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            {/* Tactile Ivory Editorial Surface */}
            <article className="research-folio relative overflow-hidden border border-[#E8E8E3]/25 bg-[#E8E8E3] p-6 text-[#111416] shadow-[0_38px_90px_-42px_rgba(0,0,0,0.9)] md:p-9">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#111416]/16 pb-3.5 font-mono text-[9.5px] uppercase tracking-[0.18em]">
                <span className="font-semibold text-[#713D2C]">
                  Pub. 01 · Peer-Reviewed Record
                </span>
                <span className="text-[#4B5357]">{paper.volume} · {paper.date}</span>
              </div>

              <h3 className="mt-6 font-display text-[clamp(1.55rem,2.7vw,2.35rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#090A0B]">
                {paper.title}
              </h3>

              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#394145] md:text-[15px]">
                A published research paper from my undergraduate journey — investigating how
                preprocessing, feature representations, and supervised or transformer models
                classify public sentiment on X.
              </p>

              <dl className="mt-7 grid gap-px border border-[#111416]/14 bg-[#111416]/14 sm:grid-cols-2">
                <div className="bg-[#E8E8E3] p-4">
                  <dt className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#5B6468]">
                    Publication
                  </dt>
                  <dd className="mt-1.5 text-sm font-medium leading-snug text-[#111416]">
                    {paper.journal}
                  </dd>
                </div>
                <div className="bg-[#E8E8E3] p-4">
                  <dt className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#5B6468]">
                    Issue &amp; Date
                  </dt>
                  <dd className="mt-1.5 text-sm font-medium text-[#111416]">
                    {paper.volume} — {paper.date}
                  </dd>
                </div>
                <div className="bg-[#E8E8E3] p-4">
                  <dt className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#5B6468]">
                    DOI Reference
                  </dt>
                  <dd className="mt-1.5 text-sm font-semibold">
                    <a
                      href={paper.doiUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="research-doi inline-flex items-center gap-1 text-[#713D2C] underline decoration-[#A65E3F]/75 underline-offset-4 transition-colors hover:text-[#090A0B]"
                    >
                      {paper.doi}
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  </dd>
                </div>
                <div className="bg-[#E8E8E3] p-4">
                  <dt className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#5B6468]">
                    Author Listed
                  </dt>
                  <dd className="mt-1.5 text-sm font-medium text-[#111416]">{paper.author}</dd>
                </div>
              </dl>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <a
                  href={paper.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#090A0B] px-5 py-3 font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#E8E8E3] transition-[transform,background-color,color] duration-200 hover:-translate-y-0.5 hover:bg-[#A65E3F] hover:text-[#090A0B]"
                >
                  Read publication
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                  <span className="sr-only">(PDF, opens in a new tab)</span>
                </a>
                <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#5B6468]">
                  Published PDF · {paper.journalShort}
                </span>
              </div>
            </article>

            <ul className="mt-5 flex flex-wrap gap-2" aria-label="Research topics">
              {paper.areas.map((area) => (
                <li
                  key={area}
                  className="border border-[#AEB4B7]/26 bg-[#111416]/72 px-3 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.12em] text-[#AEB4B7]"
                >
                  {area}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Stacked Publication Cover Preview */}
          <motion.div
            initial={reduceMotion ? undefined : { opacity: 0, y: 28 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.78, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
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
                  className="publication-cover-link group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C58A68]"
                >
                  <div className="publication-cover relative overflow-hidden shadow-[0_44px_90px_-36px_rgba(0,0,0,0.85)]">
                    <div className="relative p-6 md:p-7">
                      <div className="flex items-start justify-between gap-4 border-b border-white/15 pb-4">
                        <div>
                          <p className="font-display text-lg font-bold tracking-[0.08em] text-[#E5E8E7]">
                            IJARSCT
                          </p>
                          <p className="mt-1 max-w-[30ch] text-[9.5px] uppercase leading-relaxed tracking-[0.13em] text-[#AEB4B7]/78">
                            International Journal of Advanced Research in Science, Communication
                            and Technology
                          </p>
                        </div>
                        <p className="shrink-0 border border-[#C58A68]/35 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-[#C58A68]">
                          Vol. 4 · Issue 5
                        </p>
                      </div>

                      <div className="mt-8">
                        <p className="eyebrow text-[#C58A68]">Machine Learning · NLP</p>
                        <p className="mt-4 font-display text-[1.6rem] font-semibold leading-[1.08] tracking-[-0.025em] text-[#E8E8E3] md:text-[1.85rem]">
                          {paper.title}
                        </p>
                        <p className="mt-4 text-sm font-medium text-[#AEB4B7]">{paper.author}</p>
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
                      <div className="mt-1.5 flex justify-between font-mono text-[9px] uppercase tracking-[0.16em] text-[#AEB4B7]/72">
                        <span>Negative</span>
                        <span>Neutral</span>
                        <span>Positive</span>
                      </div>

                      <div className="mt-7 flex items-end justify-between gap-4 border-t border-white/15 pt-4">
                        <div>
                          <p className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-[#93999A]">
                            Published
                          </p>
                          <p className="mt-1 text-xs font-medium text-[#E8E8E3]">{paper.date}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-[#93999A]">
                            DOI
                          </p>
                          <p className="mt-1 font-mono text-[11px] font-medium text-[#E5E8E7]">
                            {paper.doi}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </a>
              </div>
              <figcaption className="mt-4 text-center font-mono text-[10px] uppercase tracking-[0.18em] text-[#93999A]">
                Publication preview — typeset for this portfolio
              </figcaption>
            </figure>
          </motion.div>
        </div>

        {/* Methodology Index — Fine-Line Pipeline */}
        <div className="mt-20 border-t border-[var(--world-line)] pt-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#C58A68]">
                Methodology Sequence
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.025em] text-[#E5E8E7] md:text-3xl">
                Inside the paper
              </h3>
            </div>
            <p className="text-sm text-[#AEB4B7]">From raw posts to sentiment classification.</p>
          </div>

          <ol className="mt-8 grid gap-px overflow-hidden border border-[var(--world-line)] bg-[var(--world-line)] md:grid-cols-5">
            {paper.inside.map((step, index) => (
              <motion.li
                key={step.label}
                initial={reduceMotion ? undefined : { opacity: 0, y: 14 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group relative bg-[#0B0E10] p-5 transition-colors hover:bg-[#111416]"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-[#A65E3F] transition-transform duration-300 group-hover:scale-x-100"
                />
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#C58A68]">
                  0{index + 1}
                </p>
                <p className="mt-3 font-display text-sm font-semibold uppercase tracking-[0.04em] text-[#E8E8E3]">
                  {step.label}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#AEB4B7]/84">{step.text}</p>
              </motion.li>
            ))}
          </ol>

          <div className="research-result mt-6 flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between md:p-8">
            <div>
              <p className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#93999A]">
                Reported result
              </p>
              <p className="mt-2 font-display text-2xl font-semibold tracking-[-0.025em] text-[#E8E8E3] md:text-3xl">
                {paper.reportedResult.model} reached{' '}
                <span className="text-[#C58A68]">
                  {paper.reportedResult.value} {paper.reportedResult.metric}
                </span>{' '}
                in the study.
              </p>
            </div>
            <p className="max-w-xs text-xs leading-relaxed text-[#93999A] md:text-sm">
              This is the result reported in the published paper — not a claim about a separate,
              independent model.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
