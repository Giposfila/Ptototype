import type { Metadata } from 'next'
import Link from 'next/link'
import { COMPANY } from '@/lib/data/constants'

export const metadata: Metadata = {
  title: 'Согласие на обработку персональных данных',
  robots: { index: false },
}

export default function ConsentPage() {
  return (
    <div className="min-h-screen">
      <nav aria-label="Хлебные крошки" className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <ol className="flex items-center gap-2 text-sm text-gray-500" role="list">
            <li><Link href="/" className="hover:text-brand-blue">Главная</Link></li>
            <li aria-hidden="true">/</li>
            <li className="text-gray-900 font-medium" aria-current="page">Согласие на обработку ПД</li>
          </ol>
        </div>
      </nav>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-display-sm font-bold text-gray-900 mb-8">
          Согласие на обработку персональных данных
        </h1>

        <div className="prose-article space-y-6 text-gray-700">
          <p>
            Настоящим я, субъект персональных данных, в соответствии с Федеральным законом от 27.07.2006 № 152-ФЗ «О персональных данных», даю согласие {COMPANY.fullName} (ИНН {COMPANY.inn}, адрес: {COMPANY.legalAddress}) на обработку следующих персональных данных:
          </p>

          <ul className="list-disc list-inside space-y-1">
            <li>Фамилия, имя, отчество</li>
            <li>Номер контактного телефона</li>
            <li>Адрес электронной почты</li>
          </ul>

          <p>Цели обработки: ответ на обращение, подготовка коммерческого предложения.</p>
          <p>Перечень действий: сбор, систематизация, накопление, хранение, уточнение, использование.</p>
          <p>Срок действия согласия: 3 года с момента его предоставления.</p>
          <p>Согласие может быть отозвано путём направления письменного заявления на {COMPANY.email}.</p>

          <p className="text-gray-400 text-sm">Текст предоставлен заказчиком. Актуальная редакция — {new Date().toLocaleDateString('ru-RU')}.</p>
        </div>
      </div>
    </div>
  )
}
