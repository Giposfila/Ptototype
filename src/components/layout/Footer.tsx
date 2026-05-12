import Link from 'next/link'
import { COMPANY } from '@/lib/data/constants'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-gray-300" aria-label="Подвал сайта">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Col 1: About */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 bg-brand-blue rounded-lg flex items-center justify-center flex-shrink-0" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                  <path d="M20 14.66V20a2 2 0 01-2 2H4a2 2 0 01-2-2V6a2 2 0 012-2h5.34" />
                  <polygon points="18 2 22 6 12 16 8 16 8 12 18 2" />
                </svg>
              </div>
              <div>
                <span className="text-lg font-bold text-white block">АКВАТЕРМ</span>
                <span className="text-xs text-gray-400">с 1996 года</span>
              </div>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed mb-5">
              Подбор, поставка и сопровождение инженерного оборудования для систем отопления и водоснабжения.
            </p>
            <div className="flex items-center gap-3">
              <a
                href={COMPANY.vk}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-gray-800 hover:bg-brand-blue rounded-lg flex items-center justify-center transition-colors"
                aria-label="ВКонтакте"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M11.701 18.771h1.472s.444-.049.67-.292c.208-.226.202-.649.202-.649s-.029-1.985.893-2.277c.908-.287 2.073 1.917 3.308 2.764.936.643 1.646.502 1.646.502l3.308-.046s1.73-.107.91-1.464c-.067-.111-.477-.999-2.454-2.826-2.067-1.91-1.792-1.602.699-4.91 1.516-2.018 2.122-3.249 1.933-3.774-.18-.502-1.287-.369-1.287-.369l-3.722.023s-.276-.038-.481.083c-.2.119-.33.396-.33.396s-.588 1.564-1.372 2.893c-1.656 2.813-2.319 2.962-2.59 2.787-.63-.406-.473-1.629-.473-2.499 0-2.718.412-3.85-.804-4.14-.403-.097-.7-.16-1.732-.171-1.324-.014-2.443.003-3.077.314-.422.205-.748.663-.549.689.246.033.803.150 1.098.553.38.519.367 1.685.367 1.685s.218 3.199-.509 3.594c-.499.267-1.184-.278-2.655-2.773-.754-1.302-1.323-2.744-1.323-2.744s-.11-.269-.307-.414c-.239-.174-.574-.23-.574-.23L.545 6.885s-.522.015-.714.241c-.17.201-.013.617-.013.617s2.523 5.905 5.381 8.88c2.62 2.727 5.595 2.548 5.595 2.548h1.332l-.025-.4z" />
                </svg>
              </a>
              <a
                href={COMPANY.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-gray-800 hover:bg-brand-blue rounded-lg flex items-center justify-center transition-colors"
                aria-label="Telegram"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M11.944 0A12 12 0 100 12a12 12 0 0011.944-12zM18.82 5.62l-2.04 9.613c-.15.664-.544.825-1.1.513l-3.04-2.24-1.47 1.414c-.163.163-.3.3-.612.3l.218-3.088 5.626-5.082c.244-.218-.054-.338-.378-.12L6.822 12.39 3.83 11.42c-.66-.206-.673-.66.138-.975l14.655-5.65c.55-.2 1.033.133.855.962l-.458 2.862z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div>
            <h3 className="text-white font-semibold mb-5">Навигация</h3>
            <ul className="space-y-3 text-sm">
              {[
                { label: 'Каталог оборудования', href: '/equipment' },
                { label: 'Реализованные проекты', href: '/projects' },
                { label: 'Сервис и обслуживание', href: '/service' },
                { label: 'О компании', href: '/about' },
                { label: 'Блог', href: '/blog' },
                { label: 'Новости', href: '/news' },
                { label: 'Контакты', href: '/contacts' },
              ].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-gray-400 hover:text-white transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Equipment categories */}
          <div>
            <h3 className="text-white font-semibold mb-5">Оборудование</h3>
            <ul className="space-y-3 text-sm">
              {[
                { label: 'Насосы', href: '/equipment/pumps' },
                { label: 'Запорная арматура', href: '/equipment/valves' },
                { label: 'Теплообменники', href: '/equipment/heat-exchangers' },
                { label: 'Регулирующие клапаны', href: '/equipment/control-valves' },
                { label: 'Контроллеры автоматики', href: '/equipment/controllers' },
                { label: 'КИПиА', href: '/equipment/instrumentation' },
              ].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-gray-400 hover:text-white transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contacts + Telegram widget */}
          <div>
            <h3 className="text-white font-semibold mb-5">Контакты</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-0.5" aria-hidden="true">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span className="text-gray-400">{COMPANY.address}</span>
              </li>
              <li>
                <a href={`tel:${COMPANY.phoneRaw}`} className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.67A2 2 0 012 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
                  </svg>
                  {COMPANY.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${COMPANY.email}`} className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                  {COMPANY.email}
                </a>
              </li>
              <li className="text-gray-400 text-xs mt-2">
                {COMPANY.workHours}
              </li>
            </ul>

            {/* Telegram widget placeholder */}
            <div className="mt-5 bg-gray-800 rounded-xl p-4 border border-gray-700">
              <div className="flex items-center gap-2 mb-3">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="#229ED9" aria-hidden="true">
                  <path d="M11.944 0A12 12 0 100 12a12 12 0 0011.944-12zM18.82 5.62l-2.04 9.613c-.15.664-.544.825-1.1.513l-3.04-2.24-1.47 1.414c-.163.163-.3.3-.612.3l.218-3.088 5.626-5.082c.244-.218-.054-.338-.378-.12L6.822 12.39 3.83 11.42c-.66-.206-.673-.66.138-.975l14.655-5.65c.55-.2 1.033.133.855.962l-.458 2.862z" />
                </svg>
                <span className="text-white text-sm font-semibold">Telegram-канал</span>
              </div>
              <p className="text-gray-400 text-xs mb-3">Новости и акции АКВАТЕРМ</p>
              <a
                href={COMPANY.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-brand-cyan hover:text-white text-xs font-medium transition-colors"
              >
                Подписаться →
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div className="text-xs text-gray-500">
              <p>© {year} {COMPANY.fullName}. Все права защищены.</p>
              <p className="mt-1">ИНН {COMPANY.inn} · КПП {COMPANY.kpp} · ОГРН {COMPANY.ogrn}</p>
              <p className="mt-1">{COMPANY.legalAddress}</p>
            </div>
            <div className="flex flex-wrap gap-4 text-xs text-gray-500">
              <Link href="/privacy" className="hover:text-gray-300 transition-colors">
                Политика обработки ПД
              </Link>
              <Link href="/consent" className="hover:text-gray-300 transition-colors">
                Согласие на обработку ПД
              </Link>
              <Link href="/terms" className="hover:text-gray-300 transition-colors">
                Пользовательское соглашение
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
