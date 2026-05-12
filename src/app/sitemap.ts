import type { MetadataRoute } from 'next'
import { equipmentCategories, equipmentItems } from '@/lib/data/equipment'
import { projects } from '@/lib/data/projects'
import { blogPosts, newsItems } from '@/lib/data/blog'
import { COMPANY } from '@/lib/data/constants'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = COMPANY.website

  const staticPages: MetadataRoute.Sitemap = [
    { url: base, lastModified: new Date(), changeFrequency: 'weekly', priority: 1.0 },
    { url: `${base}/equipment`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${base}/projects`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/service`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/about`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/blog`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.7 },
    { url: `${base}/news`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.7 },
    { url: `${base}/contacts`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.6 },
  ]

  const categoryPages: MetadataRoute.Sitemap = equipmentCategories.map((cat) => ({
    url: `${base}/equipment/${cat.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: 0.8,
  }))

  const itemPages: MetadataRoute.Sitemap = equipmentItems.map((item) => ({
    url: `${base}/equipment/${item.categorySlug}/${item.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.7,
  }))

  const projectPages: MetadataRoute.Sitemap = projects
    .filter((p) => p.isFeatured)
    .map((p) => ({
      url: `${base}/projects/${p.slug}`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.6,
    }))

  const blogPages: MetadataRoute.Sitemap = blogPosts.map((p) => ({
    url: `${base}/blog/${p.slug}`,
    lastModified: new Date(p.publishedAt),
    changeFrequency: 'monthly',
    priority: 0.6,
  }))

  const newsPages: MetadataRoute.Sitemap = newsItems.map((n) => ({
    url: `${base}/news/${n.slug}`,
    lastModified: new Date(n.publishedAt),
    changeFrequency: 'monthly',
    priority: 0.5,
  }))

  return [...staticPages, ...categoryPages, ...itemPages, ...projectPages, ...blogPages, ...newsPages]
}
