import type { MetadataRoute } from 'next'

const siteUrlRaw =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : undefined)

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteUrlRaw) return []

  const base = siteUrlRaw.replace(/\/$/, '')
  return [
    {
      url: base,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
  ]
}
