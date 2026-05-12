import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { COMPANY, STATS } from '@/lib/data/constants'
import { teamMembers, certificates, partners } from '@/lib/data/blog'

export const metadata: Metadata = {
  title: 'О компании',
  description:
    'АКВАТЕРМ — официальный дилер ADL, CNP, IMP Pumps, ОВЕН в Екатеринбурге. Работаем с 1996 года. Подбор и поставка инженерного оборудования для B2B.',
}

const timeline = [
  { year: '1996', event: 'Основание компании АКВАТЕРМ в Екатеринбурге' },
  { year: '2003', event: 'Первый крупный проект для промышленного предприятия' },
  { year: '2008', event: 'Партнёрство с Теплосила — поставка теплообменников' },
  { year: '2010', event: 'Официальный дилер ADL по запорной арматуре' },
  { year: '2012', event: 'Начало сотрудничества с CNP (насосы)' },
  { year: '2016', event: 'Официальный дилер IMP Pumps' },
  { year: '2019', event: 'Партнёрство с «Энерго-про» по комплексным проектам' },
  { year: '2024', event: 'Расширение сервисной службы, покрытие всего УрФО' },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Breadcrumb */}
      <nav aria-label="Хлебные крошки" className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <ol className="flex items-center gap-2 text-sm text-gray-500" role="list">
            <li><Link href="/" className="hover:text-brand-blue">Главная</Link></li>
            <li aria-hidden="true">/</li>
            <li className="text-gray-900 font-medium" aria-current="page">О компании</li>
          </ol>
        </div>
      </nav>

      {/* Hero */}
      <section className="bg-gradient-to-br from-brand-blue to-brand-blue-dark text-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-display-md lg:text-display-lg font-bold mb-6">О компании АКВАТЕРМ</h1>
          <p className="text-blue-100 text-lg max-w-2xl leading-relaxed">
            С 1996 года помогаем промышленным предприятиям, ЖКХ и проектным организациям Уральского региона решать задачи по подбору и поставке инженерного оборудования.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="text-display-sm font-bold text-gray-900 mb-6">Миссия</h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  АКВАТЕРМ обеспечивает промышленные предприятия, жилищно-коммунальный сектор и проектные организации надёжным инженерным оборудованием от проверенных производителей.
                </p>
                <p>
                  Мы не просто поставляем оборудование — мы выступаем техническим партнёром на всём жизненном цикле системы: от проектирования до постгарантийного обслуживания.
                </p>
                <p>
                  За 28 лет работы мы реализовали сотни проектов на объектах разного масштаба — от небольших ИТП до крупных промышленных насосных станций.
                </p>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">
              {STATS.map((stat, i) => (
                <div key={i} className="bg-brand-cyan-light rounded-2xl p-6">
                  <div className="text-3xl font-bold text-brand-blue mb-1">
                    {stat.value.toLocaleString('ru-RU')}{stat.suffix}
                  </div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Timeline */}
          <div className="mt-16">
            <h2 className="text-display-sm font-bold text-gray-900 mb-10">История компании</h2>
            <div className="relative">
              <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-brand-blue/20" aria-hidden="true" />
              <div className="space-y-6">
                {timeline.map((item, i) => (
                  <div key={i} className={`flex items-start gap-6 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} flex-row relative`}>
                    <div className="md:flex-1" />
                    <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-8 h-8 bg-brand-blue rounded-full flex items-center justify-center z-10 flex-shrink-0">
                      <div className="w-3 h-3 bg-white rounded-full" aria-hidden="true" />
                    </div>
                    <div className="flex-1 md:flex-1 ml-12 md:ml-0 bg-white border border-gray-200 rounded-xl p-4">
                      <div className="text-brand-blue font-bold text-lg mb-1">{item.year}</div>
                      <div className="text-gray-700 text-sm">{item.event}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section id="team" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-display-sm font-bold text-gray-900 mb-10">Команда</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {teamMembers.map((member) => (
              <div key={member.id} className="bg-white rounded-2xl p-6 border border-gray-200 hover:border-brand-blue transition-colors text-center">
                <div className="relative w-24 h-24 rounded-2xl bg-gray-100 mx-auto mb-4 overflow-hidden">
                  <Image
                    src={member.photo}
                    alt={member.name}
                    fill
                    className="object-cover"
                    sizes="96px"
                  />
                </div>
                <div className="font-bold text-gray-900 text-lg mb-1">{member.name}</div>
                <div className="text-brand-blue text-sm mb-3">{member.position}</div>
                {member.email && (
                  <a href={`mailto:${member.email}`} className="text-xs text-gray-500 hover:text-brand-blue transition-colors block">
                    {member.email}
                  </a>
                )}
                {member.phone && (
                  <a href={`tel:${member.phone.replace(/\D/g, '')}`} className="text-xs text-gray-500 hover:text-brand-blue transition-colors block mt-0.5">
                    {member.phone}
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners */}
      <section id="partners" className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-display-sm font-bold text-gray-900 mb-4">Партнёры и поставщики</h2>
          <p className="text-gray-600 mb-10 max-w-2xl">
            Официальные дилеры ведущих производителей инженерного оборудования. Каждый партнёр выбран по критериям качества, надёжности и технической поддержки.
          </p>

          {/* Energo-pro */}
          <div className="bg-brand-cyan-light border border-brand-cyan/30 rounded-2xl p-6 mb-8 max-w-2xl">
            <div className="font-bold text-brand-blue text-lg mb-2">Партнёр: «Энерго-про»</div>
            <p className="text-gray-600 text-sm leading-relaxed">
              Стратегическое партнёрство для реализации комплексных проектов по автоматизации и управлению инженерными системами. Совместно работаем над проектами, требующими глубокой интеграции технологических и инженерных систем.
            </p>
          </div>

          {/* Brand logos */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {partners.map((partner) => (
              <div key={partner.id} className="bg-white border border-gray-200 rounded-xl p-4 text-center hover:border-brand-blue transition-colors">
                <div className="h-12 flex items-center justify-center mb-2">
                  <span className="text-xl font-bold text-gray-700">{partner.name}</span>
                </div>
                <div className="text-xs text-gray-400">с {partner.since} года</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certificates */}
      <section id="certificates" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-display-sm font-bold text-gray-900 mb-10">Сертификаты</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {certificates.map((cert) => (
              <div key={cert.id} className="bg-white border border-gray-200 rounded-2xl p-4 hover:border-brand-blue transition-colors">
                <div className="aspect-[3/4] bg-gray-50 rounded-xl mb-3 flex items-center justify-center">
                  <Image
                    src={cert.image}
                    alt={cert.title}
                    width={200}
                    height={280}
                    className="object-contain p-2"
                  />
                </div>
                <div className="text-sm font-semibold text-gray-900">{cert.title}</div>
                <div className="text-xs text-gray-500 mt-0.5">{cert.year}</div>
                {cert.pdfUrl && (
                  <a
                    href={cert.pdfUrl}
                    download
                    className="mt-2 text-xs text-brand-blue hover:underline block"
                    aria-label={`Скачать ${cert.title}`}
                  >
                    Скачать PDF
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
