'use client'

import { useEffect, useRef, useState } from 'react'
import { useInView } from 'react-intersection-observer'
import { STATS } from '@/lib/data/constants'

function CountUp({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0)
  const { ref, inView } = useInView({ triggerOnce: true })
  const raf = useRef<number>(0)

  useEffect(() => {
    if (!inView) return
    const duration = 2000
    const start = performance.now()

    const animate = (now: number) => {
      const elapsed = now - start
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.round(eased * target))
      if (progress < 1) {
        raf.current = requestAnimationFrame(animate)
      }
    }

    raf.current = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(raf.current)
  }, [inView, target])

  return (
    <span ref={ref} aria-label={`${target}${suffix}`}>
      {count.toLocaleString('ru-RU')}{suffix}
    </span>
  )
}

export function Stats() {
  return (
    <section className="bg-brand-blue text-white py-16 lg:py-20" aria-label="Цифры компании">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {STATS.map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-4xl lg:text-5xl font-bold text-brand-cyan mb-2">
                <CountUp target={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-blue-100 text-sm lg:text-base">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
