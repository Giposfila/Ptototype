import type { Metadata } from 'next'
import Link from 'next/link'
import { COMPANY } from '@/lib/data/constants'

export const metadata: Metadata = {
  title: 'Пользовательское соглашение',
  robots: { index: false },
}

export default function TermsPage() {
  return (
    <div className="min-h-screen">
      <nav aria-label="Хлебные крошки" className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <ol className="flex items-center gap-2 text-sm text-gray-500" role="list">
            <li><Link href="/" className="hover:text-brand-blue">Главная</Link></li>
            <li aria-hidden="true">/</li>
            <li className="text-gray-900 font-medium" aria-current="page">Пользовательское соглашение</li>
          </ol>
        </div>
      </nav>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-display-sm font-bold text-gray-900 mb-8">
          Пользовательское соглашение
        </h1>

        <div className="prose-article space-y-6 text-gray-700">
          <p>
            Настоящее Пользовательское соглашение регулирует использование сайта {COMPANY.website}, принадлежащего {COMPANY.fullName} (ИНН {COMPANY.inn}).
          </p>

          <h2 className="text-xl font-bold text-gray-900">1. Общие положения</h2>
          <p>Использование сайта означает принятие пользователем условий настоящего Соглашения. Компания вправе изменять условия Соглашения без предварительного уведомления.</p>

          <h2 className="text-xl font-bold text-gray-900">2. Права и обязанности пользователя</h2>
          <p>Пользователь обязуется не использовать сайт для незаконных целей, не нарушать работу сайта, предоставлять достоверные данные при заполнении форм.</p>

          <h2 className="text-xl font-bold text-gray-900">3. Интеллектуальная собственность</h2>
          <p>Все материалы сайта (тексты, изображения, дизайн) являются интеллектуальной собственностью {COMPANY.fullName} и охраняются законодательством РФ.</p>

          <h2 className="text-xl font-bold text-gray-900">4. Ограничение ответственности</h2>
          <p>Компания не несёт ответственности за технические неполадки и перебои в работе сайта, а также за действия третьих лиц.</p>

          <h2 className="text-xl font-bold text-gray-900">5. Применимое право</h2>
          <p>Настоящее Соглашение регулируется законодательством Российской Федерации.</p>

          <p className="text-gray-400 text-sm">Текст предоставлен заказчиком. Актуальная редакция — {new Date().toLocaleDateString('ru-RU')}.</p>
        </div>
      </div>
    </div>
  )
}
