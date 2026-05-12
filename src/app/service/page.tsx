import type { Metadata } from 'next'
import Link from 'next/link'
import { ContactForm } from '@/components/sections/ContactForm'
import { SERVICE_STAGES, COURSES } from '@/lib/data/constants'

export const metadata: Metadata = {
  title: 'Сервис и обслуживание',
  description:
    'Сервисное обслуживание инженерного оборудования в Екатеринбурге и УрФО. Шеф-монтаж, пусконаладка, диагностика, ремонт. Курсы обучения специалистов.',
}

const serviceDirections = [
  {
    icon: '🔧',
    title: 'Монтаж и пусконаладка',
    description: 'Шеф-монтаж поставленного оборудования, пусконаладочные работы, ввод в эксплуатацию.',
  },
  {
    icon: '🔍',
    title: 'Диагностика',
    description: 'Диагностика неисправностей насосного и теплообменного оборудования с выездом на объект.',
  },
  {
    icon: '🛠️',
    title: 'Техническое обслуживание',
    description: 'Плановое ТО насосных агрегатов, запорной арматуры, теплообменников и систем автоматики.',
  },
  {
    icon: '⚡',
    title: 'Аварийный ремонт',
    description: 'Оперативный выезд при аварийных ситуациях. Время реакции — в зависимости от договора.',
  },
  {
    icon: '📋',
    title: 'Технический надзор',
    description: 'Надзор за монтажом оборудования подрядными организациями, контроль качества работ.',
  },
  {
    icon: '📊',
    title: 'Энергетическое обследование',
    description: 'Оценка эффективности насосных систем, рекомендации по снижению потребления энергии.',
  },
]

const regions = [
  'Свердловская область',
  'Тюменская область',
  'Курганская область',
  'Челябинская область',
  'Пермский край',
  'Ханты-Мансийский АО',
  'Ямало-Ненецкий АО',
]

export default function ServicePage() {
  return (
    <div className="min-h-screen">
      {/* Breadcrumb */}
      <nav aria-label="Хлебные крошки" className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <ol className="flex items-center gap-2 text-sm text-gray-500" role="list">
            <li><Link href="/" className="hover:text-brand-blue">Главная</Link></li>
            <li aria-hidden="true">/</li>
            <li className="text-gray-900 font-medium" aria-current="page">Сервис</li>
          </ol>
        </div>
      </nav>

      {/* Hero */}
      <section className="bg-gradient-to-br from-brand-blue to-brand-blue-dark text-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-display-md lg:text-display-lg font-bold mb-6 max-w-2xl">
            Сервис и обслуживание
          </h1>
          <p className="text-blue-100 text-lg max-w-2xl leading-relaxed">
            Выполняем сервисные работы по оборудованию собственной поставки и любому другому инженерному оборудованию. Обслуживаем объекты по всему Уральскому федеральному округу.
          </p>
        </div>
      </section>

      {/* Service directions */}
      <section className="py-16 lg:py-24" aria-label="Направления сервиса">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-display-sm font-bold text-gray-900 mb-10">Направления сервиса</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {serviceDirections.map((dir, i) => (
              <div key={i} className="bg-white border border-gray-200 rounded-2xl p-6 hover:border-brand-blue hover:shadow-md transition-all">
                <div className="text-4xl mb-4" aria-hidden="true">{dir.icon}</div>
                <h3 className="font-bold text-gray-900 mb-2">{dir.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{dir.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Geography */}
      <section className="py-16 bg-gray-50" aria-label="География обслуживания">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-display-sm font-bold text-gray-900 mb-6">География обслуживания</h2>
          <div className="flex flex-wrap gap-3">
            {regions.map((region) => (
              <div key={region} className="bg-white border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-medium text-gray-700 flex items-center gap-2">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#00A3D9" strokeWidth="2" aria-hidden="true">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                {region}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Work stages */}
      <section className="py-16 lg:py-24" aria-label="Этапы работы">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-display-sm font-bold text-gray-900 mb-10 text-center">Этапы работы</h2>
          <div className="flex flex-col md:flex-row gap-0 md:gap-0">
            {SERVICE_STAGES.map((stage, i) => (
              <div key={i} className="flex-1 flex flex-col md:flex-row items-start md:items-stretch">
                <div className="flex flex-col items-center p-6 bg-white border border-gray-200 rounded-2xl md:rounded-none md:first:rounded-l-2xl md:last:rounded-r-2xl flex-1 hover:bg-brand-cyan-light transition-colors">
                  <div className="text-3xl mb-3" aria-hidden="true">{stage.icon}</div>
                  <div className="w-8 h-8 bg-brand-blue text-white rounded-full flex items-center justify-center text-sm font-bold mb-3">
                    {i + 1}
                  </div>
                  <div className="font-bold text-gray-900 mb-1 text-center">{stage.title}</div>
                  <div className="text-sm text-gray-600 text-center">{stage.description}</div>
                </div>
                {i < SERVICE_STAGES.length - 1 && (
                  <div className="hidden md:flex items-center -mx-px z-10">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#003C82" strokeWidth="2" aria-hidden="true">
                      <polyline points="9 18 15 12 9 6" />
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Courses */}
      <section id="courses" className="py-16 lg:py-24 bg-gray-50" aria-label="Курсы и обучение">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="text-display-sm font-bold text-gray-900 mb-4">Курсы и обучение</h2>
            <p className="text-gray-600">
              Практические курсы для специалистов проектных и монтажных организаций. Обучение проводят практикующие инженеры АКВАТЕРМ.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {COURSES.map((course) => (
              <div key={course.id} className="bg-white rounded-2xl p-6 border border-gray-200 hover:border-brand-blue transition-colors">
                <h3 className="font-bold text-gray-900 mb-3">{course.title}</h3>
                <p className="text-gray-600 text-sm mb-5 leading-relaxed">{course.description}</p>
                <div className="flex items-center gap-3 mb-5">
                  <span className="flex items-center gap-1 text-xs text-gray-500">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                    {course.duration}
                  </span>
                  <div className="flex gap-1">
                    {course.formats.map((f) => (
                      <span key={f} className="bg-brand-cyan-light text-brand-blue text-xs px-2 py-0.5 rounded">{f}</span>
                    ))}
                  </div>
                </div>
                <a
                  href="#service-form"
                  className="block w-full text-center bg-brand-blue text-white px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-brand-blue-dark transition-colors"
                >
                  Записаться
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact form */}
      <div id="service-form">
        <ContactForm urgency />
      </div>
    </div>
  )
}
