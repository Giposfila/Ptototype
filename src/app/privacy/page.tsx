import type { Metadata } from 'next'
import Link from 'next/link'
import { COMPANY } from '@/lib/data/constants'

export const metadata: Metadata = {
  title: 'Политика обработки персональных данных',
  robots: { index: false },
}

export default function PrivacyPage() {
  return (
    <div className="min-h-screen">
      <nav aria-label="Хлебные крошки" className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <ol className="flex items-center gap-2 text-sm text-gray-500" role="list">
            <li><Link href="/" className="hover:text-brand-blue">Главная</Link></li>
            <li aria-hidden="true">/</li>
            <li className="text-gray-900 font-medium" aria-current="page">Политика конфиденциальности</li>
          </ol>
        </div>
      </nav>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-display-sm font-bold text-gray-900 mb-8">
          Политика обработки персональных данных
        </h1>

        <div className="prose-article space-y-6 text-gray-700">
          <p>
            Настоящая Политика определяет порядок обработки персональных данных пользователей сайта {COMPANY.website} ({COMPANY.fullName}, ИНН {COMPANY.inn}).
          </p>

          <h2 className="text-xl font-bold text-gray-900">1. Данные, которые мы собираем</h2>
          <p>При заполнении форм на сайте мы собираем: имя, номер телефона, адрес электронной почты. Данные используются исключительно для связи с вами по вашему запросу.</p>

          <h2 className="text-xl font-bold text-gray-900">2. Цели обработки</h2>
          <p>Обработка ПД осуществляется в целях: ответа на запросы, подготовки коммерческих предложений, улучшения сервиса.</p>

          <h2 className="text-xl font-bold text-gray-900">3. Хранение данных</h2>
          <p>Персональные данные хранятся в течение срока, необходимого для достижения целей обработки, но не более 3 лет.</p>

          <h2 className="text-xl font-bold text-gray-900">4. Права субъекта ПД</h2>
          <p>Вы вправе запросить доступ, исправление или удаление своих персональных данных, направив запрос на {COMPANY.email}.</p>

          <h2 className="text-xl font-bold text-gray-900">5. Контакты ответственного за обработку ПД</h2>
          <p>
            {COMPANY.fullName}<br />
            Адрес: {COMPANY.legalAddress}<br />
            Email: {COMPANY.email}<br />
            Телефон: {COMPANY.phone}
          </p>

          <p className="text-gray-400 text-sm">Актуальная редакция — {new Date().toLocaleDateString('ru-RU')}. Текст предоставлен заказчиком.</p>
        </div>
      </div>
    </div>
  )
}
