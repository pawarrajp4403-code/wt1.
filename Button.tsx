import { forwardRef, ButtonHTMLAttributes } from 'react'
import { cn } from '@/utils/helpers'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'whatsapp' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  isLoading?: boolean
  children: React.ReactNode
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = 'primary',
      size = 'md',
      isLoading = false,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      'inline-flex items-center justify-center font-sora font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-primary disabled:opacity-50 disabled:cursor-not-allowed'

    const variantStyles = {
      primary:
        'px-8 py-4 text-base bg-gradient-to-r from-accent-blue to-accent-violet text-text-white rounded-lg hover:shadow-glow-mixed hover:scale-[1.02] active:scale-[0.98] focus:ring-accent-neon',
      secondary:
        'px-8 py-4 text-base border border-accent-neon/30 bg-primary/50 backdrop-blur-sm text-text-white rounded-lg hover:bg-accent-neon/10 hover:border-accent-neon/50 hover:shadow-glow-blue active:scale-[0.98] focus:ring-accent-neon',
      whatsapp:
        'px-8 py-4 text-base bg-green-600 hover:bg-green-500 text-text-white rounded-lg hover:shadow-[0_0_30px_rgba(34,197,94,0.4)] hover:scale-[1.02] active:scale-[0.98] focus:ring-green-500 gap-2',
      ghost:
        'px-6 py-3 text-sm text-text-muted hover:text-text-white hover:bg-white/5 rounded-lg active:scale-[0.98] focus:ring-white/20',
    }

    const sizeStyles = {
      sm: 'px-4 py-2 text-sm',
      md: 'px-8 py-4 text-base',
      lg: 'px-10 py-5 text-lg',
    }

    return (
      <button
        ref={ref}
        className={cn(baseStyles, variantStyles[variant], sizeStyles[size], className)}
        disabled={disabled || isLoading}
        {...props}
      >
        {isLoading && (
          <svg
            className="animate-spin -ml-1 mr-2 h-5 w-5"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        )}
        {children}
      </button>
    )
  }
)

Button.displayName = 'Button'