import type { ReactNode } from 'react'

export interface ContainerProps {
  children: ReactNode
  narrow?: boolean
  className?: string
}

/** Constrains content to the global architectural grid width and gutters. */
export function Container({ children, narrow = false, className = '' }: ContainerProps) {
  const classes = ['si-container', narrow ? 'si-container--narrow' : '', className]
    .filter(Boolean)
    .join(' ')

  return <div className={classes}>{children}</div>
}
