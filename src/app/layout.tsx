import type { Metadata, Viewport } from 'next'
import './globals.css'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { CartProvider, FloatingCartButton } from '@/components/ui/CartWidget'
import { COMPANY } from '@/lib/data/constants'

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#003C82',
}

export const metadata: Metadata = {
  metadataBase: new URL(COMPANY.website),
  title: {
    default: 'АКВАТЕРМ — инженерное оборудование для систем отопления и водоснабжения | Екатеринбург',
    template: '%s | АКВАТЕРМ',
  },
  description:
    'Подбор, поставка и сопровождение инженерного оборудования для систем отопления и водоснабжения в Екатеринбурге. Насосы, арматура, теплообменники, автоматика. B2B-поставщик с 1996 года.',
  keywords: [
    'инженерное оборудование Екатеринбург',
    'насосы для отопления',
    'запорная арматура',
    'теплообменники',
    'CNP насосы',
    'ADL арматура',
    'IMP Pumps',
    'АКВАТЕРМ',
    'оборудование для ИТП',
  ],
  authors: [{ name: COMPANY.fullName }],
  creator: COMPANY.fullName,
  publisher: COMPANY.fullName,
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  openGraph: {
    type: 'website',
    locale: 'ru_RU',
    url: COMPANY.website,
    siteName: 'АКВАТЕРМ',
    title: 'АКВАТЕРМ — инженерное оборудование | Екатеринбург',
    description: 'Подбор, поставка и сопровождение инженерного оборудования. B2B-поставщик с 1996 года.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'АКВАТЕРМ — инженерное оборудование',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'АКВАТЕРМ — инженерное оборудование | Екатеринбург',
    description: 'Подбор, поставка и сопровождение инженерного оборудования. B2B-поставщик с 1996 года.',
    images: ['/og-image.jpg'],
  },
}

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: COMPANY.fullName,
  url: COMPANY.website,
  logo: `${COMPANY.website}/logo.svg`,
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: COMPANY.phone,
    contactType: 'sales',
    areaServed: 'RU',
    availableLanguage: 'Russian',
  },
  address: {
    '@type': 'PostalAddress',
    streetAddress: COMPANY.address,
    addressLocality: COMPANY.city,
    addressCountry: 'RU',
  },
  sameAs: [COMPANY.vk, COMPANY.telegram],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        {/* Yandex.Metrika */}
        {process.env.NEXT_PUBLIC_YM_ID && (
          <script
            dangerouslySetInnerHTML={{
              __html: `(function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};m[i].l=1*new Date();for(var j=0;j<document.scripts.length;j++){if(document.scripts[j].src===r){return}}k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})(window,document,"script","https://mc.yandex.ru/metrika/tag.js","ym");ym(${process.env.NEXT_PUBLIC_YM_ID},"init",{clickmap:true,trackLinks:true,accurateTrackBounce:true,webvisor:true,ecommerce:"dataLayer"});`,
            }}
          />
        )}
      </head>
      <body>
        <CartProvider>
          <Header />
          <main id="main-content">
            {children}
          </main>
          <Footer />
          <FloatingCartButton />
        </CartProvider>
      </body>
    </html>
  )
}
