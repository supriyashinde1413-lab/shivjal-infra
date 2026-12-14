import type { ReactNode } from 'react'

export type BadgeTone = 'gold' | 'navy' | 'ivory'

export interface BadgeProps {
  children: ReactNode
  tone?: BadgeTone
  className?: string
}

/** Refined architectural status/category tag. */
export function Badge({ children, tone = 'gold', className = '' }: BadgeProps) {
  const classes = ['si-badge', `si-badge--${tone}`, className].filter(Boolean).join(' ')
  return <span className={classes}>{children}</span>
}
