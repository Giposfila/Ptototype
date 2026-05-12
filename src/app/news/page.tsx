import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { newsItems } from '@/lib/data/blog'
import { formatDate } from '@/lib/utils/format'

export const metadata: Metadata = {
  title: 'Новости',
  description: 'Новости компании АКВАТЕРМ: обновления ассортимента, выставки, акции, курсы обучения.',
}

export default function NewsPage() {
  return (
    <div className="min-h-screen">
      <nav aria-label="Хлебные крошки" className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <ol className="flex items-center gap-2 text-sm text-gray-500" role="list">
            <li><Link href="/" className="hover:text-brand-blue">Главная</Link></li>
            <li aria-hidden="true">/</li>
            <li className="text-gray-900 font-medium" aria-current="page">Новости</li>
          </ol>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-display-md font-bold text-gray-900 mb-10">Новости</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {newsItems.map((item) => (
            <article key={item.id} className="bg-white border border-gray-200 rounded-2xl overflow-hidden hover:border-brand-blue hover:shadow-lg transition-all group">
              <Link href={`/news/${item.slug}`}>
                <div className="relative h-48 bg-gray-100 overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="p-5">
                  <time className="text-xs text-gray-400 block mb-3" dateTime={item.publishedAt}>
                    {formatDate(item.publishedAt)}
                  </time>
                  <h2 className="font-bold text-gray-900 mb-2 group-hover:text-brand-blue transition-colors line-clamp-2">
                    {item.title}
                  </h2>
                  <p className="text-sm text-gray-600 line-clamp-3">{item.excerpt}</p>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}
