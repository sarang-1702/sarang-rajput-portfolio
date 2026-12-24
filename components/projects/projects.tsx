'use client'

import dynamic from 'next/dynamic'
import { useCallback, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { featuredProjects, type FeaturedProject } from '@/lib/portfolio-data'
import { scrollToY } from '@/lib/smooth-scroll-controller'
import { ProjectIntro } from './project-intro'
import { ProjectKhelyug } from './project-khelyug'
import { ProjectEcogrid } from './project-ecogrid'
import { ProjectAgentshield } from './project-agentshield'
import { ProjectLabtrack } from './project-labtrack'

const CaseStudyDrawer = dynamic(
  () => import('./case-study-drawer').then((mod) => mod.CaseStudyDrawer),
  { ssr: false },
)

export function Projects() {
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const barRef = useRef<HTMLSpanElement>(null)
  const labelsRef = useRef<(HTMLButtonElement | null)[]>([])
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null)
  const [openCaseStudy, setOpenCaseStudy] = useState<FeaturedProject['id'] | null>(null)

  useEffect(() => {
    const section = sectionRef.current
    const track = trackRef.current
    if (!section || !track) return

    gsap.registerPlugin(ScrollTrigger)

    const mm = gsap.matchMedia()
    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth)
      const panels = Array.from(track.querySelectorAll<HTMLElement>('.project-panel'))
      section.dataset.storyReady = 'true'

      const updateActiveProject = (progress: number) => {
        const viewportCenter = progress * distance() + window.innerWidth / 2
        const activeIndex = panels.findIndex(
          (panel) =>
            viewportCenter >= panel.offsetLeft &&
            viewportCenter < panel.offsetLeft + panel.offsetWidth,
        )

        panels.forEach((panel, index) => {
          panel.dataset.active = index === activeIndex ? 'true' : 'false'
        })
        labelsRef.current.forEach((label, index) => {
          if (!label) return
          const isCurrent = index === activeIndex
          label.setAttribute('data-active', isCurrent ? 'true' : 'false')
          if (isCurrent) {
            label.setAttribute('aria-current', 'true')
          } else {
            label.removeAttribute('aria-current')
          }
        })
      }

      const tween = gsap.to(track, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (barRef.current) {
              barRef.current.style.transform = `scaleX(${self.progress})`
            }
            updateActiveProject(self.progress)
          },
          onRefresh: (self) => updateActiveProject(self.progress),
        },
      })

      scrollTriggerRef.current = tween.scrollTrigger ?? null

      return () => {
        scrollTriggerRef.current = null
        tween.scrollTrigger?.kill()
        tween.kill()
        gsap.set(track, { clearProps: 'transform' })
        delete section.dataset.storyReady
        panels.forEach((panel) => delete panel.dataset.active)
      }
    })

    return () => mm.revert()
  }, [])

  const scrollToProject = useCallback((index: number) => {
    const track = trackRef.current
    const st = scrollTriggerRef.current
    if (!track) return
    const panels = Array.from(track.querySelectorAll<HTMLElement>('.project-panel'))
    const panel = panels[index]
    if (!panel) return

    if (st) {
      const dist = Math.max(0, track.scrollWidth - window.innerWidth)
      const targetProgress = dist > 0 ? Math.min(1, Math.max(0, panel.offsetLeft / dist)) : 0
      const targetY = st.start + targetProgress * (st.end - st.start)
      scrollToY(targetY, 1.05)
      return
    }

    const top = panel.getBoundingClientRect().top + window.scrollY
    scrollToY(top, 0.9)
  }, [])

  return (
    <section
      ref={sectionRef}
      id="work"
      data-header-theme="dark"
      data-story-ready="false"
      aria-label="Featured projects"
      className="projects-viewport relative bg-[var(--obsidian)]"
    >
      <div ref={trackRef} className="projects-track">
        <ProjectIntro />
        <ProjectKhelyug onOpenCaseStudy={setOpenCaseStudy} />
        <ProjectEcogrid onOpenCaseStudy={setOpenCaseStudy} />
        <ProjectAgentshield onOpenCaseStudy={setOpenCaseStudy} />
        <ProjectLabtrack onOpenCaseStudy={setOpenCaseStudy} />
      </div>

      <div className="projects-rail pointer-events-none absolute inset-x-0 bottom-0 z-20">
        <div className="shell flex items-center gap-4 py-4 xl:gap-6">
          <span className="eyebrow shrink-0 text-[var(--titanium)]">Selected work</span>
          <div
            className="pointer-events-auto flex items-center gap-4 xl:gap-5"
            role="navigation"
            aria-label="Jump to featured project"
          >
            {featuredProjects.map((project, index) => (
              <button
                key={project.id}
                type="button"
                ref={(element) => {
                  labelsRef.current[index] = element
                }}
                onClick={() => scrollToProject(index)}
                data-active="false"
                title={project.name}
                aria-label={`Jump to ${project.index} ${project.name}`}
                className="projects-rail__label eyebrow hidden cursor-pointer whitespace-nowrap xl:inline"
              >
                {project.index} {project.name.split(' — ')[0]}
              </button>
            ))}
          </div>
          <span
            className="relative ml-auto h-px w-24 shrink-0 overflow-hidden bg-white/15 lg:w-28 xl:w-32 2xl:w-40"
            aria-hidden="true"
          >
            <span
              ref={barRef}
              className="absolute inset-0 origin-left bg-[var(--copper-highlight)]"
              style={{ transform: 'scaleX(0)' }}
            />
          </span>
          <span className="eyebrow hidden shrink-0 text-[var(--titanium)] 2xl:inline" aria-hidden="true">
            Travel sideways
          </span>
        </div>
      </div>

      {openCaseStudy && (
        <CaseStudyDrawer
          projectId={openCaseStudy}
          onClose={() => setOpenCaseStudy(null)}
          onSelectProject={setOpenCaseStudy}
        />
      )}
    </section>
  )
}
