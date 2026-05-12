import Link from 'next/link'
import Image from 'next/image'
import { SectionTitle } from '@/components/ui/SectionTitle'
import { LinkButton } from '@/components/ui/Link'
import { blogPosts } from '@/lib/data/blog'
import { formatDate } from '@/lib/utils/format'

export function BlogPreview() {
  const posts = blogPosts.slice(0, 3)

  return (
    <section className="py-16 lg:py-24 bg-gray-50" aria-label="Статьи блога">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 lg:mb-16">
          <SectionTitle title="Блог" subtitle="Технические статьи и экспертные материалы" className="mb-0" />
          <LinkButton href="/blog" variant="outline" size="md" className="flex-shrink-0">
            Все статьи
          </LinkButton>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {posts.map((post) => (
            <article key={post.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow group">
              <Link href={`/blog/${post.slug}`}>
                <div className="relative h-44 bg-gray-100 overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="bg-brand-blue text-white text-xs font-medium px-3 py-1 rounded-full">
                      {post.category}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-3 text-xs text-gray-400 mb-3">
                    <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
                    <span>·</span>
                    <span>{post.readTime} мин чтения</span>
                  </div>
                  <h3 className="text-base font-bold text-gray-900 mb-2 group-hover:text-brand-blue transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-sm text-gray-600 line-clamp-3">{post.excerpt}</p>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
