import type { MetadataRoute } from 'next'

const siteUrlRaw =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : undefined)

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    ...(siteUrlRaw ? { sitemap: `${siteUrlRaw.replace(/\/$/, '')}/sitemap.xml` } : {}),
  }
}
