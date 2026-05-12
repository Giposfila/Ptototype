'use client'

import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import { cn } from '@/lib/utils/cn'
import { COMPANY, NAV_ITEMS } from '@/lib/data/constants'

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      {/* Topbar */}
      <div className="bg-brand-blue text-white text-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-4 text-blue-100">
            <span className="flex items-center gap-1">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              {COMPANY.city}
            </span>
            <span className="flex items-center gap-1">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
              {COMPANY.workHours}
            </span>
            <a href={`mailto:${COMPANY.email}`} className="hover:text-white transition-colors">
              {COMPANY.email}
            </a>
          </div>
          <div className="flex items-center gap-3">
            <a
              href={COMPANY.vk}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-200 hover:text-white transition-colors"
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
              className="text-blue-200 hover:text-white transition-colors"
              aria-label="Telegram"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M11.944 0A12 12 0 100 12a12 12 0 0011.944-12zM18.82 5.62l-2.04 9.613c-.15.664-.544.825-1.1.513l-3.04-2.24-1.47 1.414c-.163.163-.3.3-.612.3l.218-3.088 5.626-5.082c.244-.218-.054-.338-.378-.12L6.822 12.39 3.83 11.42c-.66-.206-.673-.66.138-.975l14.655-5.65c.55-.2 1.033.133.855.962l-.458 2.862z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 flex-shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue rounded-lg p-1">
            <div className="w-10 h-10 bg-brand-blue rounded-lg flex items-center justify-center" aria-hidden="true">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                <path d="M20 14.66V20a2 2 0 01-2 2H4a2 2 0 01-2-2V6a2 2 0 012-2h5.34" />
                <polygon points="18 2 22 6 12 16 8 16 8 12 18 2" />
              </svg>
            </div>
            <div>
              <span className="text-xl font-bold text-brand-blue block leading-none">АКВАТЕРМ</span>
              <span className="text-xs text-gray-500 leading-none">инженерное оборудование</span>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Основная навигация">
            {NAV_ITEMS.map((item) =>
              'dropdown' in item ? (
                <div key={item.href} className="relative" ref={dropdownRef}>
                  <button
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                    className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-gray-700 hover:text-brand-blue rounded-lg hover:bg-gray-50 transition-colors min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
                    aria-expanded={dropdownOpen}
                    aria-haspopup="true"
                  >
                    {item.label}
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      className={cn('transition-transform duration-200', dropdownOpen && 'rotate-180')}
                      aria-hidden="true"
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </button>
                  {dropdownOpen && (
                    <div className="absolute top-full left-0 mt-1 w-64 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50">
                      {item.dropdown.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          className="block px-4 py-2.5 text-sm text-gray-700 hover:text-brand-blue hover:bg-brand-cyan-light transition-colors"
                          onClick={() => setDropdownOpen(false)}
                        >
                          {sub.label}
                        </Link>
                      ))}
                      <div className="border-t border-gray-100 mt-2 pt-2">
                        <Link
                          href="/equipment"
                          className="block px-4 py-2.5 text-sm font-semibold text-brand-blue hover:bg-brand-cyan-light transition-colors"
                          onClick={() => setDropdownOpen(false)}
                        >
                          Весь каталог →
                        </Link>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className="px-3 py-2 text-sm font-medium text-gray-700 hover:text-brand-blue rounded-lg hover:bg-gray-50 transition-colors min-h-[44px] flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
                >
                  {item.label}
                </Link>
              )
            )}
          </nav>

          {/* Phone + CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={`tel:${COMPANY.phoneRaw}`}
              className="text-lg font-bold text-gray-900 hover:text-brand-blue transition-colors"
            >
              {COMPANY.phone}
            </a>
            <a
              href="#contact-form"
              className="bg-brand-blue text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-brand-blue-dark transition-colors min-h-[44px] flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
            >
              Оставить заявку
            </a>
          </div>

          {/* Mobile burger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 text-gray-700 hover:text-brand-blue rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue min-w-[44px] min-h-[44px] flex items-center justify-center"
            aria-label={mobileOpen ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={mobileOpen}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              {mobileOpen ? (
                <path d="M18 6L6 18M6 6l12 12" />
              ) : (
                <path d="M3 12h18M3 6h18M3 18h18" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 top-[108px] bg-white z-40 overflow-y-auto" role="dialog" aria-label="Мобильное меню">
          <nav className="max-w-7xl mx-auto px-4 py-4 space-y-1" aria-label="Мобильная навигация">
            {NAV_ITEMS.map((item) => (
              <div key={item.href}>
                <Link
                  href={item.href}
                  className="block px-4 py-3 text-base font-medium text-gray-800 hover:text-brand-blue hover:bg-gray-50 rounded-lg transition-colors"
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </Link>
                {'dropdown' in item && (
                  <div className="ml-4 mt-1 space-y-1">
                    {item.dropdown.map((sub) => (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        className="block px-4 py-2.5 text-sm text-gray-600 hover:text-brand-blue hover:bg-gray-50 rounded-lg transition-colors"
                        onClick={() => setMobileOpen(false)}
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="pt-4 border-t border-gray-100 space-y-3">
              <a href={`tel:${COMPANY.phoneRaw}`} className="block px-4 py-3 text-lg font-bold text-brand-blue">
                {COMPANY.phone}
              </a>
              <a
                href="#contact-form"
                className="block w-full text-center bg-brand-blue text-white px-6 py-3 rounded-lg font-semibold hover:bg-brand-blue-dark transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                Оставить заявку
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
