'use client'

import { useEffect, useRef } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react'
import {
  featuredProjects,
  projectCaseStudies,
  type FeaturedProject,
} from '@/lib/portfolio-data'
import { startLenis, stopLenis } from '@/lib/smooth-scroll-controller'

export function CaseStudyDrawer({
  projectId,
  onClose,
  onSelectProject,
}: {
  projectId: FeaturedProject['id'] | null
  onClose: () => void
  onSelectProject: (id: FeaturedProject['id']) => void
}) {
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const dialogRef = useRef<HTMLDivElement>(null)
  const bodyRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLElement | null>(null)
  const wasOpenRef = useRef(false)
  const reduceMotion = useReducedMotion()

  const study = projectId ? projectCaseStudies[projectId] : null
  const currentIndex = projectId
    ? featuredProjects.findIndex((project) => project.id === projectId)
    : -1
  const prevProject =
    currentIndex >= 0
      ? featuredProjects[(currentIndex - 1 + featuredProjects.length) % featuredProjects.length]
      : null
  const nextProject =
    currentIndex >= 0
      ? featuredProjects[(currentIndex + 1) % featuredProjects.length]
      : null

  useEffect(() => {
    const isOpen = projectId !== null
    if (!isOpen) {
      if (wasOpenRef.current) {
        wasOpenRef.current = false
        document.documentElement.classList.remove('menu-open')
        startLenis()
        triggerRef.current?.focus?.()
        triggerRef.current = null
      }
      return
    }

    if (!wasOpenRef.current) {
      wasOpenRef.current = true
      triggerRef.current = document.activeElement as HTMLElement | null
      document.documentElement.classList.add('menu-open')
      stopLenis()
      closeButtonRef.current?.focus()
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
        return
      }
      if (event.key !== 'Tab') return
      const container = dialogRef.current
      if (!container) return
      const focusable = Array.from(
        container.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
      )
      if (focusable.length === 0) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [projectId, onClose])

  // Ensure scroll lock and Lenis are restored if the drawer unmounts while open.
  useEffect(() => {
    return () => {
      if (wasOpenRef.current) {
        document.documentElement.classList.remove('menu-open')
        startLenis()
        triggerRef.current?.focus?.()
      }
    }
  }, [])

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = 0
    }
  }, [projectId])

  return (
    <AnimatePresence>
      {study && (
        <motion.div
          className="fixed inset-0 z-[160] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduceMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <button
            type="button"
            aria-label="Close case study"
            onClick={onClose}
            className="absolute inset-0 bg-[#090a0b]/80 backdrop-blur-[3px]"
          />

          <motion.div
            ref={dialogRef}
            className="case-study-drawer relative z-10 flex h-full w-full max-w-3xl flex-col border-l border-[var(--shadow-chrome)] bg-[var(--obsidian)] text-[var(--text-primary)] shadow-[0_0_90px_rgba(0,0,0,0.75)]"
            initial={reduceMotion ? false : { x: '100%' }}
            animate={{ x: 0 }}
            exit={reduceMotion ? undefined : { x: '100%' }}
            transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center justify-between gap-4 border-b border-[var(--shadow-chrome)]/70 px-5 py-4 sm:px-8">
              <div className="min-w-0">
                <p className="eyebrow flex flex-wrap items-center gap-2 text-[var(--text-secondary)]">
                  <span className="size-1.5 bg-[var(--copper-highlight)]" aria-hidden="true" />
                  Case study {study.index} <span className="opacity-40">/</span> {study.category}
                </p>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                className="inline-flex shrink-0 items-center gap-2 border border-[var(--shadow-chrome)] px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors hover:border-[var(--copper-highlight)] hover:text-[var(--copper-highlight)]"
              >
                Close <X className="size-4" aria-hidden="true" />
              </button>
            </div>

            <div
              ref={bodyRef}
              data-lenis-prevent
              className="flex-1 overflow-y-auto px-5 py-8 sm:px-8"
            >
              <div className="border-b border-[var(--shadow-chrome)]/70 pb-7">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2
                    id="case-study-title"
                    className="font-display text-[clamp(2rem,5vw,3.4rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.04em]"
                  >
                    {study.name}
                  </h2>
                  <span className="border border-[var(--copper-highlight)]/45 bg-[var(--burnt-copper)]/12 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--copper-highlight)]">
                    {study.status}
                  </span>
                </div>
                <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--titanium)]">
                  {study.summary}
                </p>

                {study.links.length > 0 && (
                  <div className="mt-6 flex flex-wrap gap-3">
                    {study.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-[var(--burnt-copper-control)] px-4 py-2.5 text-[12px] font-semibold tracking-[0.02em] text-[var(--obsidian)] transition-colors hover:bg-[var(--copper-highlight)]"
                      >
                        {link.label}
                        <ArrowUpRight className="size-3.5" aria-hidden="true" />
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    ))}
                  </div>
                )}
              </div>

              <div className="divide-y divide-[var(--shadow-chrome)]/55">
                {study.sections.map((section, index) => (
                  <section key={section.id} className="py-6">
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-[10px] tracking-[0.14em] text-[var(--copper-highlight)]">
                        0{index + 1}
                      </span>
                      <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-[var(--liquid-silver)]">
                        {section.title}
                      </h3>
                    </div>

                    {section.body && (
                      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
                        {section.body}
                      </p>
                    )}

                    {section.items && section.items.length > 0 && (
                      <ul className="mt-3 space-y-2">
                        {section.items.map((item) => (
                          <li
                            key={item}
                            className="flex gap-3 text-sm leading-relaxed text-[var(--text-secondary)]"
                          >
                            <span
                              className="mt-[8px] size-1.5 shrink-0 rotate-45 bg-[var(--copper-highlight)]"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {section.note && (
                      <p className="mt-4 border-l-2 border-[var(--copper-highlight)]/60 pl-3.5 text-xs leading-relaxed text-[var(--titanium)]">
                        {section.note}
                      </p>
                    )}
                  </section>
                ))}

                {study.stack.length > 0 && (
                  <section className="py-6">
                    <p className="eyebrow text-[var(--text-secondary)]">Verified technology stack</p>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {study.stack.map((tech) => (
                        <li
                          key={tech}
                          className="border border-[var(--shadow-chrome)] bg-[var(--graphite)] px-3 py-1.5 text-xs text-[var(--liquid-silver)]"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </section>
                )}
              </div>
            </div>

            {prevProject && nextProject && (
              <div className="flex items-center justify-between gap-3 border-t border-[var(--shadow-chrome)]/70 bg-[var(--graphite)] px-5 py-3.5 sm:px-8">
                <button
                  type="button"
                  onClick={() => onSelectProject(prevProject.id)}
                  className="inline-flex items-center gap-2 text-xs font-medium text-[var(--titanium)] transition-colors hover:text-[var(--copper-highlight)]"
                >
                  <ArrowLeft className="size-3.5" aria-hidden="true" />
                  <span>
                    {prevProject.index} {prevProject.name}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => onSelectProject(nextProject.id)}
                  className="inline-flex items-center gap-2 text-xs font-medium text-[var(--titanium)] transition-colors hover:text-[var(--copper-highlight)]"
                >
                  <span>
                    {nextProject.index} {nextProject.name}
                  </span>
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
