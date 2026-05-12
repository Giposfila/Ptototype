import { SectionTitle } from '@/components/ui/SectionTitle'
import { testimonials } from '@/lib/data/blog'
import { formatDateShort } from '@/lib/utils/format'

export function Testimonials() {
  return (
    <section className="py-16 lg:py-24 bg-gray-50" aria-label="Отзывы клиентов">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Что говорят клиенты"
          subtitle="Работаем с проектными институтами, монтажными организациями и предприятиями УрФО"
          center
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((t) => (
            <figure key={t.id} className="bg-white rounded-2xl p-6 shadow-sm flex flex-col">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" className="text-brand-cyan mb-4 flex-shrink-0" aria-hidden="true">
                <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z" fill="currentColor" />
                <path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z" fill="currentColor" />
              </svg>
              <blockquote className="text-gray-700 text-sm leading-relaxed flex-1 mb-5">
                {t.text}
              </blockquote>
              <figcaption>
                <div className="font-semibold text-gray-900 text-sm">{t.author}</div>
                <div className="text-xs text-gray-500 mt-0.5">{t.position}, {t.company}</div>
                <div className="text-xs text-gray-400 mt-0.5">{formatDateShort(t.date + '-01')}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
