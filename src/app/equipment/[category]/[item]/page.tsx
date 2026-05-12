import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { equipmentItems, getCategoryBySlug, getEquipmentItem } from '@/lib/data/equipment'
import { ContactForm } from '@/components/sections/ContactForm'
import { CartButton } from '@/components/ui/CartWidget'

interface Props {
  params: { category: string; item: string }
}

export async function generateStaticParams() {
  return equipmentItems.map((item) => ({
    category: item.categorySlug,
    item: item.slug,
  }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const item = getEquipmentItem(params.category, params.item)
  if (!item) return {}

  return {
    title: item.seoTitle ?? `${item.name} — купить в Екатеринбурге`,
    description: item.seoDescription ?? `${item.shortDescription}. Подбор и поставка в Екатеринбурге. АКВАТЕРМ.`,
    openGraph: {
      images: [{ url: item.image }],
    },
  }
}

export default function ItemPage({ params }: Props) {
  const item = getEquipmentItem(params.category, params.item)
  if (!item) notFound()

  const cat = getCategoryBySlug(params.category)

  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: item.name,
    description: item.shortDescription,
    brand: {
      '@type': 'Brand',
      name: item.brand,
    },
    image: item.images,
    offers: {
      '@type': 'Offer',
      seller: {
        '@type': 'Organization',
        name: 'АКВАТЕРМ',
      },
      availability: 'https://schema.org/InStock',
      priceCurrency: 'RUB',
    },
  }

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
            {cat && (
              <>
                <li><Link href={`/equipment/${params.category}`} className="hover:text-brand-blue">{cat.name}</Link></li>
                <li aria-hidden="true">/</li>
              </>
            )}
            <li className="text-gray-900 font-medium truncate max-w-xs" aria-current="page">{item.name}</li>
          </ol>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-12">
          {/* Images */}
          <div>
            <div className="relative aspect-square bg-gray-50 rounded-2xl overflow-hidden mb-4">
              <Image
                src={item.images[0] ?? item.image}
                alt={item.name}
                fill
                priority
                className="object-contain p-8"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            {item.images.length > 1 && (
              <div className="grid grid-cols-4 gap-2">
                {item.images.map((img, i) => (
                  <div key={i} className="relative aspect-square bg-gray-50 rounded-xl overflow-hidden cursor-pointer border-2 border-transparent hover:border-brand-blue transition-colors">
                    <Image
                      src={img}
                      alt={`${item.name} — фото ${i + 1}`}
                      fill
                      className="object-contain p-2"
                      sizes="100px"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <span className="bg-brand-cyan-light text-brand-blue text-sm font-semibold px-3 py-1 rounded-lg">
                {item.brand}
              </span>
              {item.applications.map((app) => (
                <span key={app} className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded">
                  {app}
                </span>
              ))}
            </div>

            <h1 className="text-display-sm font-bold text-gray-900 mb-4">{item.name}</h1>
            <p className="text-gray-600 leading-relaxed mb-6">{item.description}</p>

            {/* Price stub */}
            <div className="bg-brand-cyan-light border border-brand-cyan/30 rounded-xl p-4 mb-6">
              <div className="text-brand-blue font-semibold mb-1">Цена — по запросу</div>
              <p className="text-sm text-gray-600">Стоимость зависит от конфигурации и объёма заказа. Запросите КП — ответим в течение 1 рабочего дня.</p>
            </div>

            {/* Buttons */}
            <div className="flex flex-wrap gap-3 mb-8">
              <a
                href="#contact-form-product"
                className="flex-1 sm:flex-none bg-brand-blue text-white px-6 py-3 rounded-xl font-semibold hover:bg-brand-blue-dark transition-colors text-center min-h-[44px] flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
              >
                Запросить подбор
              </a>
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

            {/* Quick specs */}
            <div>
              <h2 className="font-bold text-gray-900 mb-3">Основные характеристики</h2>
              <table className="w-full text-sm">
                <tbody>
                  {Object.entries(item.specs).map(([key, val]) => (
                    <tr key={key} className="border-b border-gray-100">
                      <td className="py-2 pr-4 text-gray-500 w-1/2">{key}</td>
                      <td className="py-2 font-medium text-gray-900">{val}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Models */}
        {item.models.length > 0 && (
          <div className="mb-12">
            <h2 className="text-display-xs font-bold text-gray-900 mb-5">Модельный ряд</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="text-left px-4 py-3 font-semibold text-gray-700 border border-gray-200 min-w-[120px]">Модель</th>
                    {Object.keys(item.models[0]?.specs ?? {}).map((key) => (
                      <th key={key} className="text-left px-4 py-3 font-semibold text-gray-700 border border-gray-200 min-w-[120px]">
                        {key}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {item.models.map((model) => (
                    <tr key={model.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3 font-medium text-gray-900 border border-gray-200">{model.name}</td>
                      {Object.values(model.specs).map((val, i) => (
                        <td key={i} className="px-4 py-3 text-gray-700 border border-gray-200">{val}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Contact form with product pre-fill */}
      <div id="contact-form-product">
        <ContactForm productName={item.name} />
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
    </div>
  )
}
