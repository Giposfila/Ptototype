import type { Metadata } from 'next'
import Link from 'next/link'
import { COMPANY } from '@/lib/data/constants'
import { ContactForm } from '@/components/sections/ContactForm'

export const metadata: Metadata = {
  title: 'Контакты',
  description:
    `АКВАТЕРМ — контакты. ${COMPANY.phone}. ${COMPANY.address}. ${COMPANY.workHours}. Форма обратной связи.`,
}

export default function ContactsPage() {
  return (
    <div className="min-h-screen">
      {/* Breadcrumb */}
      <nav aria-label="Хлебные крошки" className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <ol className="flex items-center gap-2 text-sm text-gray-500" role="list">
            <li><Link href="/" className="hover:text-brand-blue">Главная</Link></li>
            <li aria-hidden="true">/</li>
            <li className="text-gray-900 font-medium" aria-current="page">Контакты</li>
          </ol>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <h1 className="text-display-md font-bold text-gray-900 mb-10">Контакты</h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
          {/* Contact info */}
          <div>
            <div className="space-y-6">
              <div>
                <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">Телефон</h2>
                <a
                  href={`tel:${COMPANY.phoneRaw}`}
                  className="text-3xl font-bold text-brand-blue hover:text-brand-blue-dark transition-colors block"
                >
                  {COMPANY.phone}
                </a>
              </div>

              <div>
                <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">Email</h2>
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="text-xl font-semibold text-brand-blue hover:underline"
                >
                  {COMPANY.email}
                </a>
              </div>

              <div>
                <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">Адрес офиса</h2>
                <p className="text-gray-700">{COMPANY.address}</p>
              </div>

              <div>
                <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">Время работы</h2>
                <p className="text-gray-700">{COMPANY.workHours}</p>
              </div>

              <div>
                <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">Социальные сети</h2>
                <div className="flex items-center gap-4">
                  <a
                    href={COMPANY.vk}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-700 hover:text-brand-blue transition-colors"
                    aria-label="ВКонтакте"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M11.701 18.771h1.472s.444-.049.67-.292c.208-.226.202-.649.202-.649s-.029-1.985.893-2.277c.908-.287 2.073 1.917 3.308 2.764.936.643 1.646.502 1.646.502l3.308-.046s1.73-.107.91-1.464c-.067-.111-.477-.999-2.454-2.826-2.067-1.91-1.792-1.602.699-4.91 1.516-2.018 2.122-3.249 1.933-3.774-.18-.502-1.287-.369-1.287-.369l-3.722.023s-.276-.038-.481.083c-.2.119-.33.396-.33.396s-.588 1.564-1.372 2.893c-1.656 2.813-2.319 2.962-2.59 2.787-.63-.406-.473-1.629-.473-2.499 0-2.718.412-3.85-.804-4.14-.403-.097-.7-.16-1.732-.171-1.324-.014-2.443.003-3.077.314-.422.205-.748.663-.549.689.246.033.803.150 1.098.553.38.519.367 1.685.367 1.685s.218 3.199-.509 3.594c-.499.267-1.184-.278-2.655-2.773-.754-1.302-1.323-2.744-1.323-2.744s-.11-.269-.307-.414c-.239-.174-.574-.23-.574-.23L.545 6.885s-.522.015-.714.241c-.17.201-.013.617-.013.617s2.523 5.905 5.381 8.88c2.62 2.727 5.595 2.548 5.595 2.548h1.332l-.025-.4z" />
                    </svg>
                    ВКонтакте
                  </a>
                  <a
                    href={COMPANY.telegram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-700 hover:text-brand-blue transition-colors"
                    aria-label="Telegram"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M11.944 0A12 12 0 100 12a12 12 0 0011.944-12zM18.82 5.62l-2.04 9.613c-.15.664-.544.825-1.1.513l-3.04-2.24-1.47 1.414c-.163.163-.3.3-.612.3l.218-3.088 5.626-5.082c.244-.218-.054-.338-.378-.12L6.822 12.39 3.83 11.42c-.66-.206-.673-.66.138-.975l14.655-5.65c.55-.2 1.033.133.855.962l-.458 2.862z" />
                    </svg>
                    Telegram
                  </a>
                </div>
              </div>

              {/* Requisites */}
              <div>
                <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">Реквизиты</h2>
                <div className="bg-gray-50 rounded-xl p-4 text-sm text-gray-700 space-y-1">
                  <div><span className="text-gray-400">Полное наименование:</span> {COMPANY.fullName}</div>
                  <div><span className="text-gray-400">ИНН:</span> {COMPANY.inn}</div>
                  <div><span className="text-gray-400">КПП:</span> {COMPANY.kpp}</div>
                  <div><span className="text-gray-400">ОГРН:</span> {COMPANY.ogrn}</div>
                  <div><span className="text-gray-400">Юр. адрес:</span> {COMPANY.legalAddress}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Yandex map */}
          <div>
            <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">Карта</h2>
            <div className="bg-gray-200 rounded-2xl overflow-hidden h-96 flex items-center justify-center">
              <div className="text-center text-gray-500">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="mx-auto mb-2" aria-hidden="true">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <p className="text-sm">Яндекс.Карта</p>
                <a
                  href={COMPANY.yandexMapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-blue text-sm hover:underline mt-1 block"
                >
                  Открыть в Яндекс.Картах →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ContactForm />
    </div>
  )
}
