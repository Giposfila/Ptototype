import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { projects, getProjectBySlug } from '@/lib/data/projects'
import { ContactForm } from '@/components/sections/ContactForm'

interface Props {
  params: { slug: string }
}

export async function generateStaticParams() {
  return projects.filter((p) => p.isFeatured).map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProjectBySlug(params.slug)
  if (!project) return {}
  return {
    title: project.title,
    description: project.description,
    openGraph: { images: [{ url: project.coverImage }] },
  }
}

export default function ProjectPage({ params }: Props) {
  const project = getProjectBySlug(params.slug)
  if (!project) notFound()

  return (
    <div className="min-h-screen">
      {/* Breadcrumb */}
      <nav aria-label="Хлебные крошки" className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <ol className="flex items-center gap-2 text-sm text-gray-500" role="list">
            <li><Link href="/" className="hover:text-brand-blue">Главная</Link></li>
            <li aria-hidden="true">/</li>
            <li><Link href="/projects" className="hover:text-brand-blue">Проекты</Link></li>
            <li aria-hidden="true">/</li>
            <li className="text-gray-900 font-medium truncate max-w-xs" aria-current="page">{project.title}</li>
          </ol>
        </div>
      </nav>

      {/* Hero image */}
      <div className="relative h-64 md:h-96 bg-gray-900">
        <Image
          src={project.coverImage}
          alt={project.title}
          fill
          priority
          className="object-cover opacity-70"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent" aria-hidden="true" />
        <div className="absolute bottom-0 left-0 right-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="bg-brand-blue text-white text-xs font-semibold px-3 py-1 rounded-full">{project.year}</span>
            <span className="bg-white/20 text-white text-xs px-3 py-1 rounded-full">{project.location}</span>
          </div>
          <h1 className="text-2xl md:text-4xl font-bold text-white max-w-3xl">{project.title}</h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main content */}
          <div className="lg:col-span-2">
            <div className="prose-article">
              {project.paragraphs.map((p, i) => (
                <p key={i} className="text-gray-700 leading-relaxed mb-4">{p}</p>
              ))}
            </div>

            {/* Gallery */}
            {project.images.length > 1 && (
              <div className="mt-10">
                <h2 className="text-xl font-bold text-gray-900 mb-5">Фотогалерея</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {project.images.map((img, i) => (
                    <div key={i} className="relative aspect-video bg-gray-100 rounded-xl overflow-hidden">
                      <Image
                        src={img}
                        alt={`${project.title} — фото ${i + 1}`}
                        fill
                        className="object-cover hover:scale-105 transition-transform duration-300"
                        sizes="(max-width: 768px) 50vw, 33vw"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <aside>
            {/* Project info */}
            <div className="bg-gray-50 rounded-2xl p-6 mb-6">
              <h3 className="font-bold text-gray-900 mb-4">О проекте</h3>
              <dl className="space-y-3 text-sm">
                <div>
                  <dt className="text-gray-500">Клиент</dt>
                  <dd className="font-medium text-gray-900 mt-0.5">{project.client}</dd>
                </div>
                <div>
                  <dt className="text-gray-500">Место</dt>
                  <dd className="font-medium text-gray-900 mt-0.5">{project.location}</dd>
                </div>
                <div>
                  <dt className="text-gray-500">Год</dt>
                  <dd className="font-medium text-gray-900 mt-0.5">{project.year}</dd>
                </div>
              </dl>
            </div>

            {/* Equipment */}
            {project.equipment.length > 0 && (
              <div className="bg-white border border-gray-200 rounded-2xl p-6 mb-6">
                <h3 className="font-bold text-gray-900 mb-4">Использованное оборудование</h3>
                <ul className="space-y-2">
                  {project.equipment.map((eq) => (
                    <li key={eq.slug}>
                      <Link
                        href={`/equipment/${eq.categorySlug}/${eq.slug}`}
                        className="text-brand-blue text-sm hover:underline flex items-center gap-1"
                      >
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                          <line x1="5" y1="12" x2="19" y2="12" />
                          <polyline points="12 5 19 12 12 19" />
                        </svg>
                        {eq.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* CTA */}
            <a
              href="#contact-form"
              className="block w-full text-center bg-brand-blue text-white px-6 py-4 rounded-xl font-semibold hover:bg-brand-blue-dark transition-colors min-h-[52px] flex items-center justify-center"
            >
              Запросить аналогичный проект
            </a>
          </aside>
        </div>
      </div>

      <ContactForm />
    </div>
  )
}
