import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Space_Grotesk, Unbounded } from 'next/font/google'
import Script from 'next/script'
import { SiteIntro } from '@/components/site-intro'
import { SmoothScroll } from '@/components/smooth-scroll'
import './globals.css'

const unbounded = Unbounded({
  subsets: ['latin'],
  variable: '--font-unbounded',
  display: 'swap',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
})

const title = 'Sarang Rajput — Developer, Product Builder & Technology Explorer'
const description =
  'Portfolio of Sarang Rajput — a third-year Computer Engineering student, developer and product builder from Maharashtra, India. Turning ambitious ideas into meaningful digital experiences through Khelyug — The Sports OS, EcoGrid AI, AgentShield, LabTrack, and published research.'

const siteUrlRaw =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : undefined)

export const metadata: Metadata = {
  ...(siteUrlRaw ? { metadataBase: new URL(siteUrlRaw) } : {}),
  title: {
    default: title,
    template: '%s — Sarang Rajput',
  },
  description,
  applicationName: 'Sarang Rajput — Portfolio',
  authors: [{ name: 'Sarang Rajput' }],
  creator: 'Sarang Rajput',
  keywords: [
    'Sarang Rajput',
    'Developer Portfolio',
    'Product Builder',
    'Technology Explorer',
    'Computer Engineering',
    'Khelyug',
    'The Sports OS',
    'EcoGrid AI',
    'AgentShield',
    'LabTrack',
    'Sentiment Analysis on X',
    'IJARSCT',
    'Machine Learning',
    'Next.js Developer',
    'Maharashtra',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: 'Sarang Rajput — Portfolio',
    title,
    description,
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#090a0b',
  width: 'device-width',
  initialScale: 1,
}

// Decides before first paint whether the intro curtain should play. Repeat
// visitors and reduced-motion users skip it entirely. The override is a style
// element appended to <head> rather than a class on <html>, so React never
// sees mutated markup it owns during hydration.
const introSkipScript = `(function(){try{var seen=sessionStorage.getItem('sr-intro-seen')==='1';var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;if(seen||reduce){var s=document.createElement('style');s.id='intro-skip-style';s.textContent='.intro{display:none!important}.hero-rise{animation-delay:var(--d,0ms)!important}.hero-line>span{animation-delay:var(--d,0ms)!important}';document.head.appendChild(s)}}catch(e){}})();`

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${unbounded.variable} ${spaceGrotesk.variable} bg-background`}
    >
      <body className="bg-background font-sans text-foreground antialiased">
        <Script id="intro-skip" strategy="beforeInteractive">
          {introSkipScript}
        </Script>
        <SiteIntro />
        <SmoothScroll />
        {children}
        {process.env.NODE_ENV === 'production' && process.env.VERCEL === '1' ? (
          <Analytics />
        ) : null}
      </body>
    </html>
  )
}
