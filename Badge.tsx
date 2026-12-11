import { HTMLAttributes, forwardRef } from 'react'
import { cn } from '@/utils/helpers'

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'accent' | 'success' | 'warning' | 'outline'
  size?: 'sm' | 'md' | 'lg'
}

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant = 'default', size = 'md', children, ...props }, ref) => {
    const variantStyles = {
      default:
        'bg-accent-blue/20 text-accent-neon border border-accent-blue/30',
      accent:
        'bg-gradient-to-r from-accent-neon/20 to-accent-violet/20 text-accent-neon border border-accent-neon/30',
      success:
        'bg-green-500/20 text-green-400 border border-green-500/30',
      warning:
        'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30',
      outline:
        'bg-transparent text-text-muted border border-white/10 hover:border-accent-neon/50 hover:text-text-white',
    }

    const sizeStyles = {
      sm: 'px-2 py-0.5 text-xs',
      md: 'px-3 py-1 text-sm',
      lg: 'px-4 py-1.5 text-base',
    }

    return (
      <span
        ref={ref}
        className={cn(
          'inline-flex items-center font-sora font-medium rounded-full',
          variantStyles[variant],
          sizeStyles[size],
          className
        )}
        {...props}
      >
        {children}
      </span>
    )
  }
)

Badge.displayName = 'Badge'