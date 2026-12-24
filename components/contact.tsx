import { ArrowUp, ArrowUpRight, Mail, Phone } from 'lucide-react'
import { CopyEmail } from '@/components/copy-email'
import { ChapterMark } from '@/components/chapter-mark'
import { GithubIcon, LinkedinIcon } from '@/components/icons'
import { contact, profile } from '@/lib/portfolio-data'

export function Contact() {
  return (
    <section
      id="contact"
      data-world="contact"
      data-header-theme="dark"
      aria-labelledby="contact-title"
      className="world relative isolate overflow-hidden"
    >
      <div className="contact-stage pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <div className="contact-orbit" aria-hidden="true">
          <span className="contact-orbit__ring contact-orbit__ring--outer" />
          <span className="contact-orbit__ring contact-orbit__ring--inner" />
          <span className="contact-orbit__core" />
        </div>
      </div>
      <div
        className="bg-grain pointer-events-none absolute inset-0 opacity-[0.15] mix-blend-overlay"
        aria-hidden="true"
      />

      <div className="relative z-10">
        <div className="shell pb-16 pt-28 md:pb-24 md:pt-36">
          <ChapterMark index="08" label="Contact" />

          <div className="mt-6 grid gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <h2
                id="contact-title"
                className="font-display text-[clamp(2.2rem,5.4vw,5.4rem)] font-extrabold uppercase leading-[0.88] tracking-[-0.045em]"
              >
                <span className="chrome-text block">Bring a</span>{' '}
                <span className="chrome-outline block">Problem Worth</span>{' '}
                <span className="block">
                  <span className="chrome-text">Solving</span>
                  <span className="text-[var(--copper-highlight)]">.</span>
                </span>
              </h2>

              <p className="mt-7 max-w-xl text-base leading-relaxed t-muted md:text-lg">
                {contact.body}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs uppercase tracking-[0.16em] t-muted">
                <span className="flex items-center gap-2">
                  <span
                    className="size-1.5 rounded-full bg-[var(--copper-highlight)] shadow-[0_0_12px_3px_rgba(197,138,104,0.3)]"
                    aria-hidden="true"
                  />
                  Maharashtra, India
                </span>
                <span>Open to collaborations</span>
                <span>Replies by email</span>
              </div>
            </div>

            <div className="flex flex-col justify-end lg:col-span-5">
              <div className="border-t border-[var(--world-line)]">
                <div className="contact-method -mx-3 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--world-line)] px-3 py-5">
                  <div className="min-w-0">
                    <p className="eyebrow flex items-center gap-2 t-muted">
                      <Mail className="size-3.5" aria-hidden="true" /> Email
                    </p>
                    <a
                      href={`mailto:${profile.email}`}
                      className="mt-2 block break-all font-display text-lg font-medium tracking-[-0.015em] transition-colors duration-200 hover:text-[var(--world-accent-2)] md:text-xl"
                    >
                      {profile.email}
                    </a>
                  </div>
                  <CopyEmail email={profile.email} />
                </div>

                <div className="contact-method -mx-3 border-b border-[var(--world-line)] px-3 py-5">
                  <p className="eyebrow flex items-center gap-2 t-muted">
                    <Phone className="size-3.5" aria-hidden="true" /> Phone
                  </p>
                  <a
                    href={profile.phoneHref}
                    className="mt-2 block font-display text-lg font-medium tracking-[-0.015em] transition-colors duration-200 hover:text-[var(--world-accent-2)] md:text-xl"
                  >
                    {profile.phone}
                  </a>
                </div>

                <div className="grid grid-cols-2 gap-px border-b border-[var(--world-line)]">
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-social group flex items-center justify-between gap-3 py-5 pr-4"
                  >
                    <span className="flex items-center gap-3">
                      <GithubIcon className="size-4" /> GitHub
                    </span>
                    <ArrowUpRight
                      className="size-4 opacity-60 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-social group flex items-center justify-between gap-3 border-l border-[var(--world-line)] py-5 pl-4"
                  >
                    <span className="flex items-center gap-3">
                      <LinkedinIcon className="size-4" /> LinkedIn
                    </span>
                    <ArrowUpRight
                      className="size-4 opacity-60 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <footer className="border-t border-[var(--world-line)]">
          <div className="shell flex flex-col gap-4 py-7 text-[11px] uppercase tracking-[0.18em] t-muted md:flex-row md:items-center md:justify-between">
            <p>© 2026 Sarang Rajput</p>
            <p className="hidden text-[var(--world-fg)] opacity-75 lg:block">
              Exhibition 01—08 · Obsidian × Liquid Chrome × Burnt Copper
            </p>
            <div className="flex items-center gap-5">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden transition-colors hover:text-[var(--world-fg)] sm:inline"
              >
                GitHub
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden transition-colors hover:text-[var(--world-fg)] sm:inline"
              >
                LinkedIn
              </a>
              <a
                href="#top"
                className="inline-flex items-center gap-2 transition-colors hover:text-[var(--world-fg)]"
              >
                Back to top <ArrowUp className="size-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </footer>
      </div>
    </section>
  )
}
