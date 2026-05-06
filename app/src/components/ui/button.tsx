import { cva, type VariantProps } from 'class-variance-authority'
import { forwardRef, type ButtonHTMLAttributes } from 'react'

import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold tracking-tight transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050816] disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default:
          'bg-gradient-to-r from-cyan-400 to-blue-500 text-[#050816] shadow-[0_0_30px_-6px_rgba(0,229,255,0.65)] hover:shadow-[0_0_40px_-4px_rgba(0,229,255,0.9)] hover:brightness-110',
        secondary:
          'border border-white/15 bg-white/5 text-white backdrop-blur-md hover:border-cyan-400/40 hover:bg-white/10',
        ghost:
          'text-slate-200 hover:bg-white/5 hover:text-white border border-transparent',
      },
      size: {
        default: 'h-12 px-8',
        sm: 'h-10 px-5 text-xs',
        lg: 'h-14 px-10 text-base',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
)

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  ),
)
Button.displayName = 'Button'
