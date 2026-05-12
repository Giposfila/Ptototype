import type { MetadataRoute } from 'next'
import { COMPANY } from '@/lib/data/constants'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/404'],
      },
    ],
    sitemap: `${COMPANY.website}/sitemap.xml`,
  }
}
