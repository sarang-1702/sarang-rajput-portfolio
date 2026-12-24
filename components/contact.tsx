import { ArrowUp, ArrowUpRight, Mail, Phone } from 'lucide-react'
import { CopyEmail } from '@/components/copy-email'
import { ChapterMark } from '@/components/chapter-mark'
import { GithubIcon, LinkedinIcon } from '@/components/icons'
import { profile } from '@/lib/portfolio-data'

export function Contact() {
  return (
    <section
      id="contact"
      data-world="contact"
      data-header-theme="light"
      aria-labelledby="contact-title"
      className="world contact-world relative isolate overflow-hidden"
    >
      <div className="contact-stage pointer-events-none absolute inset-0" aria-hidden="true">
        <span className="contact-stage__horizon" />
        <span className="contact-stage__light" />
      </div>

      <div className="relative z-10">
        <div className="shell pb-16 pt-28 md:pb-20 md:pt-36">
          <ChapterMark index="08" label="The final atelier" />

          <div className="contact-opening">
            <div className="contact-opening__copy">
              <p className="contact-kicker">A new conversation begins</p>
              <h2
                id="contact-title"
                className="font-display text-[clamp(2.3rem,6.1vw,7.5rem)] font-extrabold uppercase leading-[0.82] tracking-[-0.075em]"
              >
                Something
                <br />
                <span className="contact-title-metal">great</span>
                <br />
                starts
                <br />
                here<span className="contact-title-period">.</span>
              </h2>
              <p className="contact-opening__statement">
                Have an idea, an opportunity or a problem worth solving? Let&apos;s create something
                meaningful.
              </p>
              <div className="contact-meta">
                <span className="contact-meta__location">
                  <span aria-hidden="true" />
                  {profile.location}
                </span>
                <span>Open to collaborations</span>
                <span>Replies by email</span>
              </div>
            </div>

            <div className="contact-sculpture" aria-hidden="true">
              <svg
                className="contact-sculpture__arch"
                viewBox="0 0 640 520"
                fill="none"
                role="presentation"
              >
                <defs>
                  <linearGradient id="atelier-ivory" x1="118" y1="102" x2="500" y2="402">
                    <stop stopColor="#FAF9F5" />
                    <stop offset=".28" stopColor="#D2CCC0" />
                    <stop offset=".48" stopColor="#F7F5EF" />
                    <stop offset=".72" stopColor="#E6E1D7" />
                    <stop offset="1" stopColor="#B7BEC0" />
                  </linearGradient>
                  <linearGradient id="atelier-edge" x1="145" y1="89" x2="511" y2="432">
                    <stop stopColor="#fff" stopOpacity=".9" />
                    <stop offset=".5" stopColor="#B7BEC0" stopOpacity=".38" />
                    <stop offset="1" stopColor="#B69A70" stopOpacity=".68" />
                  </linearGradient>
                </defs>
                <path
                  d="M175 427C87 344 70 215 142 127 213 39 349 38 444 103c91 63 135 180 105 278-8 27-21 51-39 72"
                  stroke="url(#atelier-ivory)"
                  strokeWidth="62"
                  strokeLinecap="round"
                />
                <path
                  d="M175 427C87 344 70 215 142 127 213 39 349 38 444 103c91 63 135 180 105 278-8 27-21 51-39 72"
                  stroke="url(#atelier-edge)"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M180 399C120 335 104 241 143 171"
                  stroke="#fff"
                  strokeOpacity=".7"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <path
                  d="M502 357c-9 28-23 51-42 70"
                  stroke="#B69A70"
                  strokeOpacity=".74"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
              <span className="contact-sculpture__plinth" />
              <span className="contact-sculpture__shadow" />
              <span className="contact-sculpture__sphere">
                <span className="contact-sculpture__sphere-sheen" />
              </span>
              <span className="contact-sculpture__caption">Study in reflection / 08</span>
            </div>
          </div>

          <div className="contact-details">
            <div className="contact-details__intro">
              <p className="eyebrow">The next step</p>
              <p>For thoughtful work, interesting questions and meaningful collaborations.</p>
            </div>

            <div className="contact-links">
              <div className="contact-method contact-method--email">
                <div className="min-w-0">
                  <p className="eyebrow flex items-center gap-2">
                    <Mail className="size-3.5" aria-hidden="true" /> Email
                  </p>
                  <a href={`mailto:${profile.email}`} className="contact-method__value">
                    {profile.email}
                  </a>
                </div>
                <span className="contact-copy">
                  <CopyEmail email={profile.email} />
                </span>
              </div>

              <div className="contact-method contact-method--phone">
                <p className="eyebrow flex items-center gap-2">
                  <Phone className="size-3.5" aria-hidden="true" /> Phone
                </p>
                <a href={profile.phoneHref} className="contact-method__value">
                  {profile.phone}
                </a>
              </div>

              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-social"
              >
                <span>
                  <GithubIcon className="size-4" /> GitHub
                </span>
                <ArrowUpRight className="size-4" aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-social"
              >
                <span>
                  <LinkedinIcon className="size-4" /> LinkedIn
                </span>
                <ArrowUpRight className="size-4" aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>
          </div>
        </div>

        <footer className="contact-footer">
          <div className="shell flex flex-col gap-4 py-7 text-[11px] uppercase tracking-[0.18em] md:flex-row md:items-center md:justify-between">
            <p>© 2026 Sarang Rajput</p>
            <p className="hidden lg:block">Exhibition 01—08 · Ivory Atelier × Liquid Titanium</p>
            <div className="flex items-center gap-5">
              <a href={profile.github} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
              <a href="#top" className="inline-flex items-center gap-2">
                Back to top <ArrowUp className="size-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </footer>
      </div>
    </section>
  )
}
