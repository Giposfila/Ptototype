import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { equipmentCategories, getEquipmentByCategory, getCategoryBySlug } from '@/lib/data/equipment'
import { BRANDS } from '@/lib/data/constants'
import { CartButton } from '@/components/ui/CartWidget'

interface Props {
  params: { category: string }
}

export async function generateStaticParams() {
  return equipmentCategories.map((cat) => ({ category: cat.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const cat = getCategoryBySlug(params.category)
  if (!cat) return {}

  return {
    title: `${cat.name} — каталог`,
    description: `${cat.description}. Подбор и поставка в Екатеринбурге.`,
  }
}

export default function CategoryPage({ params }: Props) {
  const cat = getCategoryBySlug(params.category)
  if (!cat) notFound()

  const items = getEquipmentByCategory(params.category)

  return (
    <div className="min-h-screen">
      {/* Breadcrumb */}
      <nav aria-label="Хлебные крошки" className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <ol className="flex items-center gap-2 text-sm text-gray-500" role="list">
            <li><Link href="/" className="hover:text-brand-blue">Главная</Link></li>
            <li aria-hidden="true">/</li>
            <li><Link href="/equipment" className="hover:text-brand-blue">Каталог</Link></li>
            <li aria-hidden="true">/</li>
            <li className="text-gray-900 font-medium" aria-current="page">{cat.name}</li>
          </ol>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Header */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-4xl" aria-hidden="true">{cat.icon}</span>
            <h1 className="text-display-md font-bold text-gray-900">{cat.name}</h1>
          </div>
          <p className="text-gray-600 max-w-2xl">{cat.description}</p>
        </div>

        {/* Filters */}
        <div className="bg-gray-50 rounded-2xl p-4 mb-8 flex flex-wrap gap-3 items-center">
          <span className="text-sm font-medium text-gray-700">Бренд:</span>
          <button className="bg-brand-blue text-white text-sm px-3 py-1.5 rounded-lg min-h-[36px]">Все</button>
          {BRANDS.map((brand) => (
            <button key={brand} className="bg-white border border-gray-200 text-gray-700 text-sm px-3 py-1.5 rounded-lg hover:border-brand-blue hover:text-brand-blue transition-colors min-h-[36px]">
              {brand}
            </button>
          ))}
        </div>

        {/* Items */}
        {items.length === 0 ? (
          <div className="text-center py-20 text-gray-500">
            <p className="text-lg mb-2">Позиции этой категории появятся в ближайшее время</p>
            <Link href="/contacts" className="text-brand-blue hover:underline">Оставить запрос</Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item) => (
              <article key={item.id} className="bg-white border border-gray-200 rounded-2xl overflow-hidden hover:border-brand-blue hover:shadow-lg transition-all group">
                <Link href={`/equipment/${cat.slug}/${item.slug}`}>
                  <div className="relative h-48 bg-gray-50 overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-contain p-4 transition-transform duration-300 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>
                </Link>
                <div className="p-5">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="bg-brand-cyan-light text-brand-blue text-xs font-semibold px-2 py-1 rounded">
                      {item.brand}
                    </span>
                    {item.applications.slice(0, 2).map((app) => (
                      <span key={app} className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded">
                        {app}
                      </span>
                    ))}
                  </div>
                  <Link href={`/equipment/${cat.slug}/${item.slug}`}>
                    <h2 className="font-bold text-gray-900 mb-2 group-hover:text-brand-blue transition-colors">
                      {item.name}
                    </h2>
                  </Link>
                  <p className="text-sm text-gray-600 line-clamp-2 mb-4">{item.shortDescription}</p>
                  <div className="flex items-center gap-2">
                    <Link
                      href={`/equipment/${cat.slug}/${item.slug}`}
                      className="flex-1 text-center text-sm font-semibold text-brand-blue border border-brand-blue rounded-lg py-2 hover:bg-brand-blue hover:text-white transition-colors min-h-[40px] flex items-center justify-center"
                    >
                      Подробнее
                    </Link>
                    <CartButton
                      item={{
                        id: item.id,
                        name: item.name,
                        brand: item.brand,
                        categorySlug: item.categorySlug,
                        slug: item.slug,
                        image: item.image,
                      }}
                    />
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Главная', item: 'https://aquatherm-ural.ru' },
              { '@type': 'ListItem', position: 2, name: 'Каталог', item: 'https://aquatherm-ural.ru/equipment' },
              { '@type': 'ListItem', position: 3, name: cat.name, item: `https://aquatherm-ural.ru/equipment/${cat.slug}` },
            ],
          }),
        }}
      />
    </div>
  )
}
