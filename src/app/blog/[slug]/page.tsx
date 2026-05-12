import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { blogPosts, getBlogPostBySlug } from '@/lib/data/blog'
import { formatDate } from '@/lib/utils/format'
import { COMPANY } from '@/lib/data/constants'

interface Props {
  params: { slug: string }
}

export async function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getBlogPostBySlug(params.slug)
  if (!post) return {}
  return {
    title: post.seoTitle ?? post.title,
    description: post.seoDescription ?? post.excerpt,
    openGraph: { images: [{ url: post.image }] },
  }
}

export default function BlogPostPage({ params }: Props) {
  const post = getBlogPostBySlug(params.slug)
  if (!post) notFound()

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt,
    image: post.image,
    author: { '@type': 'Organization', name: COMPANY.fullName },
    publisher: { '@type': 'Organization', name: COMPANY.fullName, logo: `${COMPANY.website}/logo.svg` },
    datePublished: post.publishedAt,
  }

  return (
    <div className="min-h-screen">
      <nav aria-label="Хлебные крошки" className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <ol className="flex items-center gap-2 text-sm text-gray-500" role="list">
            <li><Link href="/" className="hover:text-brand-blue">Главная</Link></li>
            <li aria-hidden="true">/</li>
            <li><Link href="/blog" className="hover:text-brand-blue">Блог</Link></li>
            <li aria-hidden="true">/</li>
            <li className="text-gray-900 font-medium truncate max-w-xs" aria-current="page">{post.title}</li>
          </ol>
        </div>
      </nav>

      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="bg-brand-blue text-white text-xs font-medium px-3 py-1 rounded-full">
              {post.category}
            </span>
            <time className="text-sm text-gray-400" dateTime={post.publishedAt}>
              {formatDate(post.publishedAt)}
            </time>
            <span className="text-sm text-gray-400">{post.readTime} мин чтения</span>
          </div>
          <h1 className="text-display-sm font-bold text-gray-900 mb-4">{post.title}</h1>
          <p className="text-xl text-gray-600 leading-relaxed">{post.excerpt}</p>
        </div>

        {/* Cover */}
        <div className="relative aspect-video bg-gray-100 rounded-2xl overflow-hidden mb-10">
          <Image
            src={post.image}
            alt={post.title}
            fill
            priority
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 672px"
          />
        </div>

        {/* Content */}
        <div
          className="prose-article"
          dangerouslySetInnerHTML={{ __html: post.content.replace(/\n/g, '<br/>') }}
        />

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-10 pt-6 border-t border-gray-100">
          {post.tags.map((tag) => (
            <span key={tag} className="bg-gray-100 text-gray-600 text-xs px-3 py-1 rounded-full">
              #{tag}
            </span>
          ))}
        </div>

        {/* Share */}
        <div className="flex items-center gap-3 mt-6">
          <span className="text-sm text-gray-500">Поделиться:</span>
          <a
            href={`https://vk.com/share.php?url=${encodeURIComponent(`${COMPANY.website}/blog/${post.slug}`)}&title=${encodeURIComponent(post.title)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-gray-500 hover:text-brand-blue transition-colors"
          >
            ВКонтакте
          </a>
          <a
            href={`https://t.me/share/url?url=${encodeURIComponent(`${COMPANY.website}/blog/${post.slug}`)}&text=${encodeURIComponent(post.title)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-gray-500 hover:text-brand-blue transition-colors"
          >
            Telegram
          </a>
        </div>
      </article>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
    </div>
  )
}
