import Link from 'next/link'
import Image from 'next/image'
import { SectionTitle } from '@/components/ui/SectionTitle'
import { LinkButton } from '@/components/ui/Link'
import { equipmentCategories } from '@/lib/data/equipment'

export function EquipmentCategories() {
  return (
    <section className="py-16 lg:py-24 bg-gray-50" aria-label="Категории оборудования">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 lg:mb-16">
          <SectionTitle
            title="Каталог оборудования"
            subtitle="6 категорий, более 270 позиций от ведущих мировых производителей"
            className="mb-0"
          />
          <LinkButton href="/equipment" variant="outline" size="md" className="flex-shrink-0">
            Весь каталог
          </LinkButton>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 lg:gap-6">
          {equipmentCategories.map((cat) => (
            <Link
              key={cat.id}
              href={`/equipment/${cat.slug}`}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100 hover:border-brand-blue/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
            >
              <div className="relative h-36 bg-gradient-to-br from-brand-cyan-light to-blue-50 overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-5xl" aria-hidden="true">{cat.icon}</span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" aria-hidden="true" />
              </div>
              <div className="p-4">
                <h3 className="font-bold text-gray-900 mb-1 group-hover:text-brand-blue transition-colors">
                  {cat.name}
                </h3>
                {cat.itemCount && (
                  <p className="text-xs text-gray-500">{cat.itemCount} позиций</p>
                )}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
