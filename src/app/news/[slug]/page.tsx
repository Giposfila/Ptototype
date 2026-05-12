import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { newsItems, getNewsItemBySlug } from '@/lib/data/blog'
import { formatDate } from '@/lib/utils/format'
import { COMPANY } from '@/lib/data/constants'

interface Props {
  params: { slug: string }
}

export async function generateStaticParams() {
  return newsItems.map((n) => ({ slug: n.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const item = getNewsItemBySlug(params.slug)
  if (!item) return {}
  return {
    title: item.title,
    description: item.excerpt,
    openGraph: { images: [{ url: item.image }] },
  }
}

export default function NewsItemPage({ params }: Props) {
  const item = getNewsItemBySlug(params.slug)
  if (!item) notFound()

  return (
    <div className="min-h-screen">
      <nav aria-label="Хлебные крошки" className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <ol className="flex items-center gap-2 text-sm text-gray-500" role="list">
            <li><Link href="/" className="hover:text-brand-blue">Главная</Link></li>
            <li aria-hidden="true">/</li>
            <li><Link href="/news" className="hover:text-brand-blue">Новости</Link></li>
            <li aria-hidden="true">/</li>
            <li className="text-gray-900 font-medium truncate max-w-xs" aria-current="page">{item.title}</li>
          </ol>
        </div>
      </nav>

      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <time className="text-sm text-gray-400 block mb-4" dateTime={item.publishedAt}>
          {formatDate(item.publishedAt)}
        </time>
        <h1 className="text-display-sm font-bold text-gray-900 mb-6">{item.title}</h1>
        <p className="text-xl text-gray-600 leading-relaxed mb-8">{item.excerpt}</p>

        <div className="relative aspect-video bg-gray-100 rounded-2xl overflow-hidden mb-10">
          <Image
            src={item.image}
            alt={item.title}
            fill
            priority
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 672px"
          />
        </div>

        <div className="prose-article">
          <p className="text-gray-700 leading-relaxed">{item.content}</p>
        </div>

        {/* Share */}
        <div className="flex items-center gap-3 mt-10 pt-6 border-t border-gray-100">
          <span className="text-sm text-gray-500">Поделиться:</span>
          <a
            href={`https://vk.com/share.php?url=${encodeURIComponent(`${COMPANY.website}/news/${item.slug}`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-gray-500 hover:text-brand-blue transition-colors"
          >
            ВКонтакте
          </a>
          <a
            href={`https://t.me/share/url?url=${encodeURIComponent(`${COMPANY.website}/news/${item.slug}`)}&text=${encodeURIComponent(item.title)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-gray-500 hover:text-brand-blue transition-colors"
          >
            Telegram
          </a>
        </div>
      </article>
    </div>
  )
}
