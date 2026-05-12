import { cn } from '@/lib/utils/cn'

interface SectionTitleProps {
  title: string
  subtitle?: string
  center?: boolean
  className?: string
  tag?: 'h1' | 'h2' | 'h3'
}

export function SectionTitle({ title, subtitle, center = false, className, tag: Tag = 'h2' }: SectionTitleProps) {
  return (
    <div className={cn('mb-10 lg:mb-16', center && 'text-center', className)}>
      <Tag className="text-display-md lg:text-display-lg font-bold text-gray-900 leading-tight">
        {title}
      </Tag>
      {subtitle && (
        <p className="mt-4 text-lg text-gray-500 max-w-2xl" style={center ? { margin: '1rem auto 0' } : {}}>
          {subtitle}
        </p>
      )}
    </div>
  )
}
