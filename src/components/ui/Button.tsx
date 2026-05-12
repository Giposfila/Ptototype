'use client'

import { forwardRef } from 'react'
import { cn } from '@/lib/utils/cn'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  asChild?: boolean
  href?: string
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', children, ...props }, ref) => {
    const base =
      'inline-flex items-center justify-center gap-2 font-semibold rounded-lg transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none min-h-[44px]'

    const variants = {
      primary:
        'bg-brand-blue text-white hover:bg-brand-blue-dark active:scale-[0.98] shadow-md hover:shadow-lg',
      secondary:
        'bg-brand-cyan text-white hover:bg-cyan-600 active:scale-[0.98] shadow-md hover:shadow-lg',
      outline:
        'border-2 border-brand-blue text-brand-blue hover:bg-brand-blue hover:text-white active:scale-[0.98]',
      ghost:
        'text-brand-blue hover:bg-brand-cyan-light active:scale-[0.98]',
    }

    const sizes = {
      sm: 'px-4 py-2 text-sm',
      md: 'px-6 py-3 text-base',
      lg: 'px-8 py-4 text-lg',
    }

    return (
      <button
        ref={ref}
        className={cn(base, variants[variant], sizes[size], className)}
        {...props}
      >
        {children}
      </button>
    )
  }
)

Button.displayName = 'Button'

export { Button }
