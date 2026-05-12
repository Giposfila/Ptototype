import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="text-center max-w-md mx-auto px-4">
        <div className="text-8xl font-bold text-brand-blue/20 mb-6" aria-hidden="true">404</div>
        <h1 className="text-display-xs font-bold text-gray-900 mb-4">Страница не найдена</h1>
        <p className="text-gray-600 mb-8">
          Страница, которую вы ищете, не существует или была перемещена.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/"
            className="bg-brand-blue text-white px-6 py-3 rounded-xl font-semibold hover:bg-brand-blue-dark transition-colors min-h-[44px] flex items-center justify-center"
          >
            На главную
          </Link>
          <Link
            href="/equipment"
            className="border border-brand-blue text-brand-blue px-6 py-3 rounded-xl font-semibold hover:bg-brand-blue hover:text-white transition-colors min-h-[44px] flex items-center justify-center"
          >
            Каталог
          </Link>
        </div>
      </div>
    </div>
  )
}
