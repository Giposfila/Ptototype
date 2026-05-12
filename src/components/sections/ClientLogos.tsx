import { SectionTitle } from '@/components/ui/SectionTitle'

const clients = [
  'ПАО «УралМаш»',
  'МУП «Теплосеть»',
  'ООО «УГМК»',
  'Группа «Синара»',
  'МКУ «Жилищно-коммунальный»',
  'ООО «СтройПроект»',
  'Уральская горно-металлургическая компания',
  'ГК «Атомстройкомплекс»',
  'ООО «Энерго-про»',
  'ПАО «Уральская сталь»',
  'МБУ «Городской центр управления»',
  'ООО «Уральский завод»',
]

export function ClientLogos() {
  return (
    <section className="py-16 lg:py-20" aria-label="Наши клиенты">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Наши клиенты"
          subtitle="Работаем с ведущими промышленными предприятиями, организациями ЖКХ и проектными институтами Уральского региона"
          center
        />

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {clients.map((client, i) => (
            <div
              key={i}
              className="bg-gray-50 hover:bg-white border border-gray-200 hover:border-gray-300 hover:shadow-sm rounded-xl p-4 flex items-center justify-center text-center transition-all duration-200 min-h-[72px]"
            >
              <span className="text-sm font-medium text-gray-600">{client}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
