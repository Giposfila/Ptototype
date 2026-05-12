import { LinkButton } from '@/components/ui/Link'
import { COMPANY } from '@/lib/data/constants'

export function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-brand-blue via-brand-blue-dark to-[#001640] text-white overflow-hidden min-h-[580px] flex items-center" aria-label="Главный баннер">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10" aria-hidden="true">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="white" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Decorative circle */}
      <div className="absolute -right-40 top-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-cyan rounded-full opacity-10 blur-3xl" aria-hidden="true" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-blue-100 text-sm font-medium px-4 py-2 rounded-full mb-6">
            <span className="w-2 h-2 bg-brand-cyan rounded-full animate-pulse" aria-hidden="true" />
            С 1996 года на рынке инженерного оборудования Урала
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
            Инженерное оборудование для систем&nbsp;
            <span className="text-brand-cyan">отопления и водоснабжения</span>
          </h1>

          <p className="text-xl text-blue-100 mb-8 leading-relaxed max-w-2xl">
            Подбор, поставка и сопровождение насосов, арматуры, теплообменников и систем автоматики для проектных институтов, монтажных организаций и промышленных предприятий Екатеринбурга и УрФО.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-10">
            <LinkButton
              href="/equipment"
              variant="secondary"
              size="lg"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <rect x="2" y="3" width="20" height="14" rx="2" />
                <path d="M8 21h8M12 17v4" />
              </svg>
              Подобрать оборудование
            </LinkButton>
            <a
              href="#contact-form"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 text-lg font-semibold border-2 border-white/40 text-white rounded-lg hover:bg-white/10 transition-all min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.67A2 2 0 012 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
              </svg>
              Связаться
            </a>
          </div>

          <a
            href={COMPANY.yandexDiskCatalogs}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-blue-200 hover:text-white text-sm transition-colors group"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="16" y1="13" x2="8" y2="13" />
              <line x1="16" y1="17" x2="8" y2="17" />
              <polyline points="10 9 9 9 8 9" />
            </svg>
            <span className="group-hover:underline">Скачать каталоги производителей (PDF)</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="transition-transform group-hover:translate-x-1" aria-hidden="true">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
