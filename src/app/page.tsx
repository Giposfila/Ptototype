import type { Metadata } from 'next'
import { Hero } from '@/components/sections/Hero'
import { PortfolioPreview } from '@/components/sections/PortfolioPreview'
import { Stats } from '@/components/sections/Stats'
import { Services } from '@/components/sections/Services'
import { EquipmentCategories } from '@/components/sections/EquipmentCategories'
import { AboutCompany } from '@/components/sections/AboutCompany'
import { ClientLogos } from '@/components/sections/ClientLogos'
import { Testimonials } from '@/components/sections/Testimonials'
import { Certificates } from '@/components/sections/Certificates'
import { BlogPreview } from '@/components/sections/BlogPreview'
import { NewsPreview } from '@/components/sections/NewsPreview'
import { FAQSection } from '@/components/sections/FAQSection'
import { ContactForm } from '@/components/sections/ContactForm'
import { COMPANY } from '@/lib/data/constants'

export const metadata: Metadata = {
  title: 'АКВАТЕРМ — инженерное оборудование для систем отопления и водоснабжения | Екатеринбург',
  description:
    'АКВАТЕРМ — официальный дилер CNP, ADL, IMP Pumps, ОВЕН в Екатеринбурге. Насосы, арматура, теплообменники, автоматика для ИТП. Подбор и поставка для B2B с 1996 года.',
  openGraph: {
    type: 'website',
    url: COMPANY.website,
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Осуществляете ли вы доставку оборудования?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Да, доставляем по всему Уральскому федеральному округу. Собственный транспорт в Екатеринбурге, транспортные компании — по региону.',
      },
    },
    {
      '@type': 'Question',
      name: 'Есть ли у вас склад в Екатеринбурге?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Да, основной склад расположен в Екатеринбурге. Позиции со склада отгружаем в день заказа.',
      },
    },
  ],
}

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Hero />
      <PortfolioPreview />
      <Stats />
      <Services />
      <EquipmentCategories />
      <AboutCompany />
      <ClientLogos />
      <Testimonials />
      <Certificates />
      <BlogPreview />
      <NewsPreview />
      <FAQSection />
      <ContactForm />
    </>
  )
}
