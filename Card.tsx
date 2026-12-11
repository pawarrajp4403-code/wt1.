import { forwardRef, HTMLAttributes } from 'react'
import { cn } from '@/utils/helpers'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'glass' | 'gradient-border'
  hover?: boolean
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant = 'default', hover = false, children, ...props }, ref) => {
    const variantStyles = {
      default: 'bg-primary/50 backdrop-blur-sm border border-white/10 rounded-2xl',
      glass: 'bg-primary/30 backdrop-blur-md border border-white/5 rounded-2xl',
      'gradient-border':
        'relative bg-primary/50 backdrop-blur-sm rounded-2xl before:absolute before:inset-0 before:rounded-[inherit] before:p-[1px] before:bg-gradient-to-r before:from-accent-neon/50 before:to-accent-violet/50 before:-z-10',
    }

    const hoverStyles = hover
      ? 'transition-all duration-500 hover:border-accent-neon/30 hover:shadow-glow-mixed hover:scale-[1.02]'
      : 'transition-all duration-300'

    return (
      <div
        ref={ref}
        className={cn(variantStyles[variant], hoverStyles, className)}
        {...props}
      >
        {children}
      </div>
    )
  }
)

Card.displayName = 'Card'

export const CardHeader = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('p-6 pb-0', className)} {...props} />
  )
)

CardHeader.displayName = 'CardHeader'

export const CardContent = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('p-6', className)} {...props} />
  )
)

CardContent.displayName = 'CardContent'

export const CardFooter = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('p-6 pt-0', className)} {...props} />
  )
)

CardFooter.displayName = 'CardFooter'