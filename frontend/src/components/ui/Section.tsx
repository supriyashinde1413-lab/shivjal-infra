import type { ReactNode } from 'react'

export type SurfaceTone = 'navy' | 'deep-navy' | 'ivory' | 'beige' | 'white'
export type SectionSpacing = 'compact' | 'default' | 'spacious'

export interface SectionProps {
  children: ReactNode
  id?: string
  surface?: SurfaceTone
  spacing?: SectionSpacing
  ambient?: boolean
  gridOverlay?: boolean
  className?: string
}

/** Semantic page band enforcing surface theme, vertical rhythm, and subtle architectural lighting. */
export function Section({
  children,
  id,
  surface = 'navy',
  spacing = 'default',
  ambient = false,
  gridOverlay = false,
  className = '',
}: SectionProps) {
  const classes = [
    'si-section',
    spacing !== 'default' ? `si-section--${spacing}` : '',
    ambient ? 'si-section--ambient' : '',
    gridOverlay ? 'si-section--grid' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <section id={id} data-surface={surface} className={classes}>
      {children}
    </section>
  )
}
