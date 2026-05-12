'use client'

import { useState } from 'react'
import Image from 'next/image'
import { SectionTitle } from '@/components/ui/SectionTitle'
import { certificates } from '@/lib/data/blog'

export function Certificates() {
  const [activeIdx, setActiveIdx] = useState(0)
  const visible = 4
  const total = certificates.length
  const canPrev = activeIdx > 0
  const canNext = activeIdx + visible < total

  return (
    <section className="py-16 lg:py-24" aria-label="Сертификаты">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Сертификаты и дилерские договоры"
          subtitle="Официальные дилеры ведущих производителей инженерного оборудования"
          center
        />

        <div className="relative">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {certificates.slice(activeIdx, activeIdx + visible).map((cert) => (
              <div
                key={cert.id}
                className="bg-white border border-gray-200 rounded-2xl p-4 flex flex-col items-center gap-3 hover:border-brand-blue hover:shadow-md transition-all group"
              >
                <div className="relative w-full aspect-[3/4] bg-gray-50 rounded-xl overflow-hidden">
                  <Image
                    src={cert.image}
                    alt={cert.title}
                    fill
                    className="object-contain p-2"
                    sizes="(max-width: 768px) 50vw, 25vw"
                  />
                </div>
                <div className="text-center">
                  <div className="text-sm font-semibold text-gray-900">{cert.title}</div>
                  <div className="text-xs text-gray-500 mt-0.5">{cert.issuer} · {cert.year}</div>
                </div>
                {cert.pdfUrl && (
                  <a
                    href={cert.pdfUrl}
                    download
                    className="text-xs text-brand-blue hover:underline flex items-center gap-1"
                    aria-label={`Скачать сертификат ${cert.title}`}
                  >
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
                      <polyline points="7 10 12 15 17 10" />
                      <line x1="12" y1="15" x2="12" y2="3" />
                    </svg>
                    Скачать PDF
                  </a>
                )}
              </div>
            ))}
          </div>

          {/* Controls */}
          {total > visible && (
            <div className="flex justify-center gap-3 mt-8">
              <button
                onClick={() => setActiveIdx((i) => Math.max(0, i - visible))}
                disabled={!canPrev}
                className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:border-brand-blue hover:text-brand-blue transition-colors disabled:opacity-30 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
                aria-label="Предыдущие сертификаты"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <polyline points="15 18 9 12 15 6" />
                </svg>
              </button>
              <button
                onClick={() => setActiveIdx((i) => Math.min(total - visible, i + visible))}
                disabled={!canNext}
                className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:border-brand-blue hover:text-brand-blue transition-colors disabled:opacity-30 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
                aria-label="Следующие сертификаты"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
