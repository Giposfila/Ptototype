import type { Metadata } from 'next'
import Link from 'next/link'
import { equipmentCategories } from '@/lib/data/equipment'
import { BRANDS } from '@/lib/data/constants'

export const metadata: Metadata = {
  title: 'Каталог оборудования',
  description:
    'Каталог инженерного оборудования АКВАТЕРМ: насосы, арматура, теплообменники, контроллеры, КИПиА. 6 категорий, более 270 позиций от ADL, CNP, IMP Pumps, ОВЕН.',
}

export default function EquipmentPage() {
  return (
    <div className="min-h-screen">
      {/* Breadcrumb */}
      <nav aria-label="Хлебные крошки" className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <ol className="flex items-center gap-2 text-sm text-gray-500" role="list">
            <li><Link href="/" className="hover:text-brand-blue">Главная</Link></li>
            <li aria-hidden="true"><span>/</span></li>
            <li className="text-gray-900 font-medium" aria-current="page">Каталог оборудования</li>
          </ol>
        </div>
      </nav>

      {/* Hero */}
      <div className="bg-white border-b border-gray-100 py-10 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-display-md lg:text-display-lg font-bold text-gray-900 mb-4">
            Каталог оборудования
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl">
            Насосы, арматура, теплообменники, регулирующие клапаны, контроллеры и КИПиА от ведущих производителей. Цены — по запросу.
          </p>

          {/* Brands */}
          <div className="flex flex-wrap gap-2 mt-6">
            {BRANDS.map((brand) => (
              <span key={brand} className="bg-gray-100 text-gray-700 text-sm px-3 py-1 rounded-full">
                {brand}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Categories grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {equipmentCategories.map((cat) => (
            <Link
              key={cat.id}
              href={`/equipment/${cat.slug}`}
              className="group bg-white border border-gray-200 rounded-2xl p-6 hover:border-brand-blue hover:shadow-lg transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
            >
              <div className="text-4xl mb-4" aria-hidden="true">{cat.icon}</div>
              <h2 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-brand-blue transition-colors">
                {cat.name}
              </h2>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">{cat.description}</p>
              {cat.itemCount && (
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-400">{cat.itemCount} позиций</span>
                  <span className="text-brand-blue text-sm font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                    Смотреть
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </span>
                </div>
              )}
            </Link>
          ))}
        </div>
      </section>

      {/* Schema.org BreadcrumbList */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Главная', item: 'https://aquatherm-ural.ru' },
              { '@type': 'ListItem', position: 2, name: 'Каталог оборудования', item: 'https://aquatherm-ural.ru/equipment' },
            ],
          }),
        }}
      />
    </div>
  )
}
