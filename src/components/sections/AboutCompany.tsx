import Image from 'next/image'
import Link from 'next/link'
import { LinkButton } from '@/components/ui/Link'
import { SectionTitle } from '@/components/ui/SectionTitle'
import { teamMembers } from '@/lib/data/blog'
import { COMPANY } from '@/lib/data/constants'

export function AboutCompany() {
  return (
    <section className="py-16 lg:py-24" aria-label="О компании">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text */}
          <div>
            <SectionTitle title="О компании АКВАТЕРМ" className="mb-6" />
            <div className="space-y-4 text-gray-600 leading-relaxed mb-8">
              <p>
                АКВАТЕРМ работает на рынке инженерного оборудования Урала с <strong>{COMPANY.since} года</strong>. За это время мы реализовали сотни проектов для промышленных предприятий, ЖКХ, проектных институтов и монтажных организаций.
              </p>
              <p>
                Мы — официальные дилеры ADL, Теплосилы, CNP, ОВЕН, МНПП Сатурн, НПО АСТА, IMP Pumps и Гранвэл. Каждый производитель выбран за соотношение цены, качества и поддержки.
              </p>
              <p>
                В партнёрстве с компанией <strong>«Энерго-про»</strong> реализуем комплексные проекты по автоматизации и управлению инженерными системами объектов любого масштаба.
              </p>
            </div>
            <LinkButton href="/about" variant="outline" size="md">
              Подробнее о компании
            </LinkButton>
          </div>

          {/* Team preview */}
          <div>
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-5">Руководство компании</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {teamMembers.slice(0, 3).map((member) => (
                <div key={member.id} className="text-center">
                  <div className="relative w-20 h-20 rounded-2xl bg-gray-100 mx-auto mb-3 overflow-hidden">
                    <Image
                      src={member.photo}
                      alt={member.name}
                      fill
                      className="object-cover"
                      sizes="80px"
                    />
                  </div>
                  <div className="text-sm font-semibold text-gray-900">{member.name}</div>
                  <div className="text-xs text-gray-500 mt-0.5">{member.position}</div>
                </div>
              ))}
            </div>

            {/* Partner mention */}
            <div className="mt-8 p-5 bg-brand-cyan-light rounded-2xl border border-brand-cyan/20">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-brand-blue rounded-xl flex items-center justify-center flex-shrink-0">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" aria-hidden="true">
                    <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M23 21v-2a4 4 0 00-3-3.87" />
                    <path d="M16 3.13a4 4 0 010 7.75" />
                  </svg>
                </div>
                <div>
                  <div className="font-semibold text-brand-blue mb-1">Партнёр: «Энерго-про»</div>
                  <p className="text-sm text-gray-600">Совместные комплексные проекты по автоматизации и управлению инженерными системами.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
