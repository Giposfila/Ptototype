import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { projects, projectAddresses } from '@/lib/data/projects'

export const metadata: Metadata = {
  title: 'Реализованные проекты',
  description:
    'Реализованные проекты АКВАТЕРМ: ИТП, насосные станции, тепловые пункты в Екатеринбурге и УрФО. Более 500 объектов с 1996 года.',
}

export default function ProjectsPage() {
  return (
    <div className="min-h-screen">
      {/* Breadcrumb */}
      <nav aria-label="Хлебные крошки" className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <ol className="flex items-center gap-2 text-sm text-gray-500" role="list">
            <li><Link href="/" className="hover:text-brand-blue">Главная</Link></li>
            <li aria-hidden="true">/</li>
            <li className="text-gray-900 font-medium" aria-current="page">Проекты</li>
          </ol>
        </div>
      </nav>

      {/* Header */}
      <div className="bg-white border-b border-gray-100 py-10 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-display-md lg:text-display-lg font-bold text-gray-900 mb-4">Реализованные проекты</h1>
          <p className="text-lg text-gray-600 max-w-3xl">
            Кейсы по оснащению ИТП, насосных станций, тепловых пунктов для промышленных предприятий, ЖКХ и строительных объектов Уральского региона.
          </p>
        </div>
      </div>

      {/* Featured projects */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-display-xs font-bold text-gray-900 mb-8">Ключевые проекты</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {projects.map((project) => (
            <article key={project.id} className="bg-white border border-gray-200 rounded-2xl overflow-hidden hover:border-brand-blue hover:shadow-lg transition-all group">
              <Link href={project.isFeatured ? `/projects/${project.slug}` : '#'}>
                <div className="relative h-52 bg-gray-100 overflow-hidden">
                  <Image
                    src={project.coverImage}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute top-3 left-3 flex gap-2">
                    <span className="bg-white/90 backdrop-blur-sm text-gray-700 text-xs font-medium px-3 py-1 rounded-full">
                      {project.year}
                    </span>
                    {project.isFeatured && (
                      <span className="bg-brand-blue text-white text-xs font-medium px-3 py-1 rounded-full">
                        Топ-кейс
                      </span>
                    )}
                  </div>
                </div>
              </Link>
              <div className="p-5">
                <div className="text-sm text-gray-500 mb-2">{project.location} · {project.client}</div>
                <Link href={project.isFeatured ? `/projects/${project.slug}` : '#'}>
                  <h3 className="font-bold text-gray-900 mb-3 group-hover:text-brand-blue transition-colors line-clamp-2">
                    {project.title}
                  </h3>
                </Link>
                <p className="text-sm text-gray-600 line-clamp-2 mb-4">{project.description}</p>

                {project.equipment.length > 0 && (
                  <div className="flex flex-wrap gap-1 mb-4">
                    {project.equipment.slice(0, 2).map((eq) => (
                      <Link
                        key={eq.slug}
                        href={`/equipment/${eq.categorySlug}/${eq.slug}`}
                        className="text-xs bg-brand-cyan-light text-brand-blue px-2 py-1 rounded hover:bg-brand-blue hover:text-white transition-colors"
                      >
                        {eq.name}
                      </Link>
                    ))}
                  </div>
                )}

                {project.isFeatured && (
                  <Link
                    href={`/projects/${project.slug}`}
                    className="text-brand-blue text-sm font-semibold inline-flex items-center gap-1 group-hover:gap-2 transition-all"
                  >
                    Читать кейс
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>

        {/* All addresses list */}
        <h2 className="text-display-xs font-bold text-gray-900 mb-6">Список всех объектов</h2>
        <div className="bg-gray-50 rounded-2xl overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-100">
                <th className="text-left px-6 py-3 text-gray-600 font-semibold">Объект</th>
                <th className="text-left px-6 py-3 text-gray-600 font-semibold">Город</th>
                <th className="text-left px-6 py-3 text-gray-600 font-semibold">Год</th>
              </tr>
            </thead>
            <tbody>
              {projectAddresses.map((addr, i) => (
                <tr key={i} className="border-t border-gray-200 hover:bg-white transition-colors">
                  <td className="px-6 py-3 text-gray-800">{addr.name}</td>
                  <td className="px-6 py-3 text-gray-600">{addr.city}</td>
                  <td className="px-6 py-3 text-gray-600">{addr.year}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
