import Link from 'next/link'
import Image from 'next/image'
import { SectionTitle } from '@/components/ui/SectionTitle'
import { LinkButton } from '@/components/ui/Link'
import { getFeaturedProjects } from '@/lib/data/projects'

export function PortfolioPreview() {
  const projects = getFeaturedProjects().slice(0, 3)

  return (
    <section className="py-16 lg:py-24 bg-gray-50" aria-label="Реализованные проекты">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 lg:mb-16">
          <SectionTitle
            title="Реализованные проекты"
            subtitle="Комплексные решения для промышленных предприятий, ЖКХ и крупных объектов УрФО"
            className="mb-0"
          />
          <LinkButton href="/projects" variant="outline" size="md" className="flex-shrink-0">
            Все проекты
          </LinkButton>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <article key={project.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow group">
              <Link href={`/projects/${project.slug}`}>
                <div className="relative h-52 bg-gray-200 overflow-hidden">
                  <Image
                    src={project.coverImage}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="bg-white/90 backdrop-blur-sm text-brand-blue text-xs font-semibold px-3 py-1 rounded-full">
                      {project.year}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <div className="text-sm text-gray-500 mb-2">{project.location}</div>
                  <h3 className="text-base font-bold text-gray-900 mb-3 group-hover:text-brand-blue transition-colors line-clamp-2">
                    {project.title}
                  </h3>
                  <p className="text-sm text-gray-600 line-clamp-2 mb-4">{project.description}</p>
                  <span className="text-brand-blue text-sm font-semibold inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                    Подробнее
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
