import Link from 'next/link'
import Image from 'next/image'
import { SectionTitle } from '@/components/ui/SectionTitle'
import { LinkButton } from '@/components/ui/Link'
import { newsItems } from '@/lib/data/blog'
import { formatDate } from '@/lib/utils/format'

export function NewsPreview() {
  const news = newsItems.slice(0, 3)

  return (
    <section className="py-16 lg:py-24" aria-label="Новости компании">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 lg:mb-16">
          <SectionTitle title="Новости" subtitle="Обновления ассортимента, события, акции" className="mb-0" />
          <LinkButton href="/news" variant="outline" size="md" className="flex-shrink-0">
            Все новости
          </LinkButton>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {news.map((item) => (
            <article key={item.id} className="flex flex-col gap-4 group">
              <Link href={`/news/${item.slug}`} className="block">
                <div className="relative h-44 bg-gray-100 rounded-2xl overflow-hidden mb-0">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
              </Link>
              <div>
                <time className="text-xs text-gray-400" dateTime={item.publishedAt}>
                  {formatDate(item.publishedAt)}
                </time>
                <Link href={`/news/${item.slug}`}>
                  <h3 className="text-base font-bold text-gray-900 mt-1 mb-2 group-hover:text-brand-blue transition-colors line-clamp-2">
                    {item.title}
                  </h3>
                </Link>
                <p className="text-sm text-gray-600 line-clamp-2">{item.excerpt}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
