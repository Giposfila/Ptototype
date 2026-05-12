'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { COMPANY, OBJECT_TYPES } from '@/lib/data/constants'

const schema = z.object({
  name: z.string().min(2, 'Укажите имя (минимум 2 символа)'),
  phone: z
    .string()
    .min(10, 'Укажите корректный номер телефона')
    .regex(/^[\d\s\+\-\(\)]+$/, 'Только цифры и знаки +-()')  ,
  email: z.string().email('Некорректный email'),
  objectType: z.string().min(1, 'Выберите тип объекта'),
  message: z.string().optional(),
  consent: z.boolean().refine((v) => v, 'Необходимо дать согласие'),
  honeypot: z.string().max(0, 'Bot detected'),
})

type FormValues = z.infer<typeof schema>

type Status = 'idle' | 'loading' | 'success' | 'error'

interface ContactFormProps {
  productName?: string
  urgency?: boolean
  id?: string
}

export function ContactForm({ productName, urgency = false, id = 'contact-form' }: ContactFormProps) {
  const [status, setStatus] = useState<Status>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { consent: false, objectType: '' },
  })

  const onSubmit = async (data: FormValues) => {
    setStatus('loading')
    setErrorMsg('')

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, productName }),
      })

      if (!res.ok) {
        const json = await res.json().catch(() => ({})) as Record<string, unknown>
        throw new Error((json['message'] as string) || 'Ошибка сервера')
      }

      setStatus('success')
      reset()
    } catch (err) {
      setStatus('error')
      setErrorMsg(err instanceof Error ? err.message : 'Произошла ошибка. Попробуйте ещё раз.')
    }
  }

  return (
    <section id={id} className="py-16 lg:py-24 bg-brand-blue text-white" aria-label="Форма обратной связи">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left: text */}
          <div>
            <h2 className="text-display-md lg:text-display-lg font-bold mb-6 leading-tight">
              {productName ? `Запрос на подбор: ${productName}` : 'Оставьте заявку'}
            </h2>
            <p className="text-blue-100 text-lg mb-8 leading-relaxed">
              Мы свяжемся с вами в течение одного рабочего дня. Подготовим коммерческое предложение с техническим обоснованием выбора.
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" aria-hidden="true">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.67A2 2 0 012 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
                  </svg>
                </div>
                <div>
                  <div className="text-sm text-blue-200">Телефон</div>
                  <a href={`tel:${COMPANY.phoneRaw}`} className="text-white font-semibold hover:text-brand-cyan transition-colors">
                    {COMPANY.phone}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" aria-hidden="true">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </div>
                <div>
                  <div className="text-sm text-blue-200">Email</div>
                  <a href={`mailto:${COMPANY.email}`} className="text-white font-semibold hover:text-brand-cyan transition-colors">
                    {COMPANY.email}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right: form */}
          <div className="bg-white rounded-2xl p-6 lg:p-8 text-gray-900">
            {status === 'success' ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2" aria-hidden="true">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Заявка отправлена!</h3>
                <p className="text-gray-600">Мы свяжемся с вами в течение одного рабочего дня.</p>
                <button
                  onClick={() => setStatus('idle')}
                  className="mt-6 text-brand-blue text-sm hover:underline"
                >
                  Отправить ещё одну заявку
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} noValidate aria-label="Форма заявки">
                {/* Honeypot */}
                <input
                  {...register('honeypot')}
                  type="text"
                  className="hidden"
                  aria-hidden="true"
                  tabIndex={-1}
                  autoComplete="off"
                />

                <div className="space-y-4">
                  <div>
                    <label htmlFor="cf-name" className="block text-sm font-medium text-gray-700 mb-1">
                      Имя и фамилия <span className="text-red-500" aria-hidden="true">*</span>
                    </label>
                    <input
                      {...register('name')}
                      id="cf-name"
                      type="text"
                      autoComplete="name"
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue focus:border-transparent transition-shadow"
                      placeholder="Иван Иванов"
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? 'cf-name-error' : undefined}
                    />
                    {errors.name && (
                      <p id="cf-name-error" className="mt-1 text-xs text-red-500" role="alert">{errors.name.message}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="cf-phone" className="block text-sm font-medium text-gray-700 mb-1">
                        Телефон <span className="text-red-500" aria-hidden="true">*</span>
                      </label>
                      <input
                        {...register('phone')}
                        id="cf-phone"
                        type="tel"
                        autoComplete="tel"
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue focus:border-transparent transition-shadow"
                        placeholder="+7 (343) 000-00-00"
                        aria-invalid={!!errors.phone}
                        aria-describedby={errors.phone ? 'cf-phone-error' : undefined}
                      />
                      {errors.phone && (
                        <p id="cf-phone-error" className="mt-1 text-xs text-red-500" role="alert">{errors.phone.message}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="cf-email" className="block text-sm font-medium text-gray-700 mb-1">
                        Email <span className="text-red-500" aria-hidden="true">*</span>
                      </label>
                      <input
                        {...register('email')}
                        id="cf-email"
                        type="email"
                        autoComplete="email"
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue focus:border-transparent transition-shadow"
                        placeholder="ivan@company.ru"
                        aria-invalid={!!errors.email}
                        aria-describedby={errors.email ? 'cf-email-error' : undefined}
                      />
                      {errors.email && (
                        <p id="cf-email-error" className="mt-1 text-xs text-red-500" role="alert">{errors.email.message}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="cf-object" className="block text-sm font-medium text-gray-700 mb-1">
                      Тип объекта <span className="text-red-500" aria-hidden="true">*</span>
                    </label>
                    <select
                      {...register('objectType')}
                      id="cf-object"
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue focus:border-transparent bg-white transition-shadow"
                      aria-invalid={!!errors.objectType}
                      aria-describedby={errors.objectType ? 'cf-object-error' : undefined}
                    >
                      <option value="">Выберите тип объекта</option>
                      {OBJECT_TYPES.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                    {errors.objectType && (
                      <p id="cf-object-error" className="mt-1 text-xs text-red-500" role="alert">{errors.objectType.message}</p>
                    )}
                  </div>

                  {urgency && (
                    <div>
                      <label htmlFor="cf-urgency" className="block text-sm font-medium text-gray-700 mb-1">
                        Срочность
                      </label>
                      <select
                        id="cf-urgency"
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue focus:border-transparent bg-white"
                      >
                        <option value="normal">Стандартно (1–2 дня)</option>
                        <option value="urgent">Срочно (в день обращения)</option>
                        <option value="very-urgent">Аварийно (в течение часа)</option>
                      </select>
                    </div>
                  )}

                  <div>
                    <label htmlFor="cf-message" className="block text-sm font-medium text-gray-700 mb-1">
                      Сообщение
                    </label>
                    <textarea
                      {...register('message')}
                      id="cf-message"
                      rows={3}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue focus:border-transparent resize-none transition-shadow"
                      placeholder={productName ? `Интересует ${productName}. Укажите параметры объекта...` : 'Опишите задачу, укажите параметры объекта...'}
                    />
                  </div>

                  <div className="flex items-start gap-3">
                    <input
                      {...register('consent')}
                      id="cf-consent"
                      type="checkbox"
                      className="mt-0.5 w-4 h-4 text-brand-blue border-gray-300 rounded focus:ring-brand-blue flex-shrink-0"
                      aria-invalid={!!errors.consent}
                      aria-describedby={errors.consent ? 'cf-consent-error' : undefined}
                    />
                    <label htmlFor="cf-consent" className="text-xs text-gray-500 leading-relaxed">
                      Я даю согласие на обработку персональных данных в соответствии с{' '}
                      <a href="/privacy" className="text-brand-blue hover:underline">
                        Политикой конфиденциальности
                      </a>{' '}
                      и{' '}
                      <a href="/consent" className="text-brand-blue hover:underline">
                        Согласием на обработку ПД
                      </a>
                    </label>
                  </div>
                  {errors.consent && (
                    <p id="cf-consent-error" className="text-xs text-red-500 -mt-2" role="alert">{errors.consent.message}</p>
                  )}

                  {status === 'error' && (
                    <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-xl" role="alert">
                      {errorMsg}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="w-full bg-brand-blue text-white py-3.5 px-6 rounded-xl font-semibold hover:bg-brand-blue-dark transition-colors disabled:opacity-70 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2 min-h-[48px] flex items-center justify-center gap-2"
                  >
                    {status === 'loading' ? (
                      <>
                        <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        Отправляем...
                      </>
                    ) : (
                      'Отправить заявку'
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
