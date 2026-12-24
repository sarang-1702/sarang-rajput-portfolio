import { About } from '@/components/about'
import { Achievements } from '@/components/achievements'
import { Beyond } from '@/components/beyond'
import { Capabilities } from '@/components/capabilities'
import { ChapterTransition } from '@/components/chapter-transition'
import { Contact } from '@/components/contact'
import { Education } from '@/components/education'
import { Experience } from '@/components/experience'
import { Experiments } from '@/components/experiments'
import { Hero } from '@/components/hero'
import { Projects } from '@/components/projects/projects'
import { Research } from '@/components/research'
import { SiteHeader } from '@/components/site-header'
import { profile } from '@/lib/portfolio-data'

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  jobTitle: 'Developer · Product Builder · Technology Explorer',
  description: profile.tagline,
  email: `mailto:${profile.email}`,
  telephone: '+91-7822001367',
  address: {
    '@type': 'PostalAddress',
    addressRegion: 'Maharashtra',
    addressCountry: 'IN',
  },
  affiliation: [
    {
      '@type': 'CollegeOrUniversity',
      name: 'K.K. Wagh Institute of Engineering Education and Research',
    },
    {
      '@type': 'CollegeOrUniversity',
      name: 'Guru Gobind Singh Polytechnic College, Nashik',
    },
  ],
  knowsAbout: [
    'Software Development',
    'Artificial Intelligence',
    'Agentic AI Systems',
    'Machine Learning',
    'Natural Language Processing',
    'Product Engineering',
  ],
  sameAs: [profile.github, profile.linkedin],
}

export default function Page() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <SiteHeader />

      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />

        <About />
        <Education />
        <Experience />

        <ChapterTransition
          tone="graphite"
          items={[
            'Software',
            'Artificial intelligence',
            'Product engineering',
            'Research',
            'Sport',
            'Student leadership',
          ]}
        />

        <Capabilities />
        <Projects />

        <Experiments />

        <ChapterTransition
          tone="ink"
          reverse
          items={['Research', 'NLP', 'Machine learning', 'Sentiment analysis', 'Publications']}
        />

        <Research />
        <Achievements />

        <ChapterTransition
          tone="amber"
          items={['Cricket', 'Athletics', 'Leadership', 'Community', 'Show up']}
        />

        <Beyond />

        <ChapterTransition
          tone="graphite"
          reverse
          items={['Have an idea?', 'Say hello', 'Collaborate', 'Build something meaningful']}
        />

        <Contact />
      </main>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
    </>
  )
}
