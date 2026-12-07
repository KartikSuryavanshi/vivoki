import { useId } from 'react'
import { cn } from '@/lib/utils'

export function LogoMark({ className }: { className?: string }) {
  const id = useId()
  return (
    <svg viewBox="0 0 36 36" fill="none" className={cn('size-8 shrink-0', className)} aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#168FF0" />
          <stop offset="100%" stopColor="#110045" />
        </linearGradient>
      </defs>
      <rect width="36" height="36" rx="8" fill={`url(#${id})`} />
      <path d="M10.5 11.5L18 25.5L25.5 11.5" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="26.5" cy="24.5" r="2.2" fill="#02B7EB" />
    </svg>
  )
}

export function Logo({ inverted = false, className }: { inverted?: boolean; className?: string }) {
  return (
    <span className={cn('flex items-center gap-2.5', className)}>
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span className={cn('font-sans text-xl font-black tracking-tight', inverted ? 'text-ink-foreground' : 'text-ink')}>
          Vivoki<span className="text-primary">.</span>
        </span>
        <span
          className={cn(
            'mt-0.5 text-[9px] font-bold uppercase tracking-[0.12em]',
            inverted ? 'text-ink-foreground/60' : 'text-muted-foreground',
          )}
        >
          by IWIL Ignite
        </span>
      </span>
    </span>
  )
}
