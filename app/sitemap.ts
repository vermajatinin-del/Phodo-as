import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://v0-phodo.vercel.app',
      changeFrequency: 'weekly',
      priority: 1,
    },
  ]
}
