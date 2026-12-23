'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { featuredProjects } from '@/lib/portfolio-data'
import { ProjectIntro } from './project-intro'
import { ProjectKhelyug } from './project-khelyug'
import { ProjectEcogrid } from './project-ecogrid'
import { ProjectAgentshield } from './project-agentshield'

export function Projects() {
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const barRef = useRef<HTMLSpanElement>(null)
  const labelsRef = useRef<(HTMLElement | null)[]>([])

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
          label?.setAttribute('data-active', index === activeIndex ? 'true' : 'false')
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

      return () => {
        tween.scrollTrigger?.kill()
        tween.kill()
        gsap.set(track, { clearProps: 'transform' })
        delete section.dataset.storyReady
        panels.forEach((panel) => delete panel.dataset.active)
      }
    })

    return () => mm.revert()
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
        <ProjectKhelyug />
        <ProjectEcogrid />
        <ProjectAgentshield />
      </div>

      <div className="projects-rail pointer-events-none absolute inset-x-0 bottom-0 z-20" aria-hidden="true">
        <div className="shell flex items-center gap-6 py-4">
          <span className="eyebrow shrink-0 text-[var(--titanium)]">Selected work</span>
          <div className="flex items-center gap-5">
            {featuredProjects.map((project, index) => (
              <span
                key={project.id}
                ref={(element) => {
                  labelsRef.current[index] = element
                }}
                data-active="false"
                className="projects-rail__label eyebrow hidden xl:inline"
              >
                {project.index} {project.name}
              </span>
            ))}
          </div>
          <span className="relative ml-auto h-px w-24 shrink-0 overflow-hidden bg-white/15 lg:w-40">
            <span
              ref={barRef}
              className="absolute inset-0 origin-left bg-[var(--copper-highlight)]"
              style={{ transform: 'scaleX(0)' }}
            />
          </span>
          <span className="eyebrow hidden shrink-0 text-[var(--titanium)] md:inline">
            Travel sideways
          </span>
        </div>
      </div>
    </section>
  )
}
