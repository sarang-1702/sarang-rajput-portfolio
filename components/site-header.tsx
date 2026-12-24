'use client'

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
} from 'react'
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'motion/react'
import { ArrowUpRight, X } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '@/components/icons'
import { chapters, profile, sectionAliases } from '@/lib/portfolio-data'
import { scrollToHash } from '@/lib/smooth-scroll-controller'
import { cn } from '@/lib/utils'

type Theme = 'dark' | 'light'

const navChapters = chapters.filter((chapter) => chapter.id !== 'top')

export function SiteHeader() {
  const [theme, setTheme] = useState<Theme>('dark')
  const [active, setActive] = useState('top')
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  const { scrollY, scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 160, damping: 32, mass: 0.35 })
  const reduceMotion = useReducedMotion()

  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const scrolledRef = useRef(false)

  useMotionValueEvent(scrollY, 'change', (value) => {
    const next = value > 24
    if (next !== scrolledRef.current) {
      scrolledRef.current = next
      setScrolled(next)
    }
  })

  // Follow which chapter owns the middle band of the viewport. The header
  // inverts its palette and the rail + nav highlight follow along.
  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>('main [data-header-theme]'),
    )

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          const element = entry.target as HTMLElement
          setTheme(element.dataset.headerTheme === 'light' ? 'light' : 'dark')
          const rawId = element.id
          if (rawId) setActive(sectionAliases[rawId] ?? rawId)
        }
      },
      { rootMargin: '-42% 0px -52% 0px', threshold: 0 },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  // Full-screen index: scroll lock, focus handling, Escape, focus trap.
  useEffect(() => {
    if (!open) return
    const root = document.documentElement
    const previousFocus = document.activeElement as HTMLElement | null
    root.classList.add('menu-open')
    closeButtonRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        return
      }
      if (event.key !== 'Tab') return
      const container = menuRef.current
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

    const desktop = window.matchMedia('(min-width: 1024px)')
    const onBreakpointChange = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false)
    }

    document.addEventListener('keydown', onKeyDown)
    desktop.addEventListener('change', onBreakpointChange)

    return () => {
      root.classList.remove('menu-open')
      document.removeEventListener('keydown', onKeyDown)
      desktop.removeEventListener('change', onBreakpointChange)
      previousFocus?.focus?.()
    }
  }, [open])

  const handleNav = useCallback(
    (event: ReactMouseEvent<HTMLAnchorElement>, id: string) => {
      event.preventDefault()
      document.documentElement.classList.remove('menu-open')

      if (open) {
        setOpen(false)
        window.setTimeout(() => {
          scrollToHash(`#${id}`)
          window.history.replaceState(null, '', `#${id}`)
        }, 60)
      } else {
        scrollToHash(`#${id}`)
        window.history.replaceState(null, '', `#${id}`)
      }
    },
    [open],
  )

  return (
    <>
      <header
        className="site-header fixed inset-x-0 top-0 z-[80] transition-[background-color,border-color] duration-300"
        data-theme={theme}
        data-scrolled={scrolled ? 'true' : 'false'}
        style={{ color: 'var(--h-fg)' }}
      >
        <div className="absolute inset-x-0 top-0 h-[2px] overflow-hidden" aria-hidden="true">
          <motion.span
            className="site-progress block h-full w-full"
            style={{ scaleX: progress }}
          />
        </div>

        <div className="shell flex h-[72px] items-center justify-between gap-4">
          <a
            href="#top"
            onClick={(event) => handleNav(event, 'top')}
            className="flex items-center gap-3"
            aria-label="Sarang Rajput — back to top"
          >
            <span className="chrome-mono flex size-9 items-center justify-center font-display text-[11px] font-extrabold tracking-[-0.02em] shadow-[inset_0_1px_0_rgba(255,255,255,0.75),inset_0_-1px_0_rgba(0,0,0,0.28),0_6px_18px_rgba(197,138,104,0.2)]">
              SR
            </span>
            <span className="hidden flex-col leading-none xl:flex">
              <span className="whitespace-nowrap font-display text-[12px] font-semibold uppercase tracking-[0.06em]">
                Sarang Rajput
              </span>
              <span
                className="eyebrow mt-1 text-[9px]"
                style={{ color: 'var(--h-muted)' }}
              >
                Portfolio · 2026
              </span>
            </span>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-5 lg:flex xl:gap-7">
            {navChapters.map((chapter) => {
              const isActive = active === chapter.id
              return (
                <a
                  key={chapter.id}
                  href={`#${chapter.id}`}
                  onClick={(event) => handleNav(event, chapter.id)}
                  aria-current={isActive ? 'location' : undefined}
                  className={cn(
                    'group relative flex items-baseline gap-1.5 text-[13px] font-medium tracking-[0.01em] transition-opacity duration-200',
                    isActive ? 'opacity-100' : 'opacity-70 hover:opacity-100',
                  )}
                >
                  <span
                    className="text-[9px] tabular-nums"
                    style={{ color: 'var(--h-muted)' }}
                  >
                    {chapter.index}
                  </span>
                  {chapter.label}
                  <span
                    aria-hidden="true"
                    className={cn(
                      'absolute -bottom-1.5 left-0 h-px w-full origin-left bg-current transition-transform duration-300',
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100',
                    )}
                  />
                </a>
              )
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href="#contact"
              onClick={(event) => handleNav(event, 'contact')}
              className="hidden whitespace-nowrap items-center gap-2 px-3.5 py-2.5 text-[12px] font-semibold tracking-[0.02em] transition-transform duration-200 hover:-translate-y-0.5 md:inline-flex xl:px-4"
              style={{ backgroundColor: 'var(--h-btn-bg)', color: 'var(--h-btn-fg)' }}
            >
              Let&rsquo;s Connect <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="mobile-index"
              aria-label="Open navigation index"
              className="flex items-center gap-2 border px-3 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] lg:hidden"
              style={{ borderColor: 'var(--h-line)' }}
            >
              <span className="flex flex-col gap-[3px]" aria-hidden="true">
                <span className="block h-px w-4 bg-current" />
                <span className="block h-px w-4 bg-current" />
              </span>
              Menu
            </button>
          </div>
        </div>
      </header>

      <ChapterRail active={active} theme={theme} onNavigate={handleNav} />

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-index"
            ref={menuRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site index"
            className="mobile-index fixed inset-0 z-[150] flex flex-col overflow-y-auto text-[var(--text-primary)]"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
          >
            <div
              className="bg-grain pointer-events-none absolute inset-0 opacity-[0.16] mix-blend-overlay"
              aria-hidden="true"
            />
            <div className="relative flex min-h-full flex-col px-5 pb-10 pt-5 sm:px-8">
              <div className="flex items-center justify-between">
                <span className="eyebrow text-[var(--text-secondary)]">Index / 2026</span>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-2 border border-white/20 px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.18em]"
                  aria-label="Close navigation index"
                >
                  Close <X className="size-4" aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Full site index" className="mt-10 flex-1">
                <ol className="border-t border-white/12">
                  {navChapters.map((chapter, index) => (
                    <motion.li
                      key={chapter.id}
                      className="border-b border-white/12"
                      initial={reduceMotion ? false : { opacity: 0, y: 22 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: 0.05 + index * 0.05,
                        duration: 0.5,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    >
                      <a
                        href={`#${chapter.id}`}
                        onClick={(event) => handleNav(event, chapter.id)}
                        className="flex items-baseline justify-between gap-4 py-4"
                      >
                        <span className="flex items-baseline gap-4">
                          <span className="eyebrow text-[var(--text-secondary)]">{chapter.index}</span>
                          <span className="font-display text-[clamp(1.6rem,7vw,2.6rem)] font-extrabold uppercase leading-none tracking-[-0.03em]">
                            {chapter.label}
                          </span>
                        </span>
                        <ArrowUpRight
                          className="size-5 shrink-0 text-[var(--text-secondary)]"
                          aria-hidden="true"
                        />
                      </a>
                    </motion.li>
                  ))}
                </ol>
              </nav>

              <div className="mt-10 space-y-4 border-t border-white/12 pt-6 text-sm">
                <a
                  href={`mailto:${profile.email}`}
                  className="block break-all font-medium text-[var(--text-primary)]"
                >
                  {profile.email}
                </a>
                <div className="flex items-center gap-5 text-[var(--text-secondary)]">
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2"
                  >
                    <GithubIcon className="size-4" /> GitHub
                  </a>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2"
                  >
                    <LinkedinIcon className="size-4" /> LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

function ChapterRail({
  active,
  theme,
  onNavigate,
}: {
  active: string
  theme: Theme
  onNavigate: (event: ReactMouseEvent<HTMLAnchorElement>, id: string) => void
}) {
  return (
    <nav
      aria-label="Chapter progress"
      className="chapter-rail fixed right-2 top-1/2 z-[70] hidden -translate-y-1/2 flex-col items-end gap-3 xl:flex"
      data-theme={theme}
    >
      {chapters.map((chapter) => {
        const isActive = active === chapter.id
        return (
          <a
            key={chapter.id}
            href={`#${chapter.id}`}
            onClick={(event) => onNavigate(event, chapter.id)}
            aria-label={`Go to ${chapter.railLabel} (${chapter.index})`}
            aria-current={isActive ? 'location' : undefined}
            data-active={isActive ? 'true' : 'false'}
            className="group flex h-2 items-center py-1"
          >
            <span className="block h-px w-3 bg-current opacity-35 transition-all duration-300 group-hover:opacity-80 group-data-[active=true]:h-[3px] group-data-[active=true]:w-7 group-data-[active=true]:opacity-100" />
          </a>
        )
      })}
    </nav>
  )
}
