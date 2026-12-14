import type { ReactNode } from 'react'

export interface ArchitecturalCardProps {
  children: ReactNode
  variant?: 'elevated' | 'editorial'
  interactive?: boolean
  flush?: boolean
  className?: string
}

/** Surface-aware architectural container for projects, services, properties, and testimonials. */
export function ArchitecturalCard({
  children,
  variant = 'elevated',
  interactive = true,
  flush = false,
  className = '',
}: ArchitecturalCardProps) {
  const classes = [
    'si-card',
    variant === 'editorial' ? 'si-card--editorial' : '',
    interactive ? 'si-card--interactive' : '',
    flush ? 'si-card--flush' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return <article className={classes}>{children}</article>
}
