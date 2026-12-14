export interface DividerProps {
  tone?: 'subtle' | 'gold'
  className?: string
}

/** Architectural horizontal hairline rule. */
export function Divider({ tone = 'subtle', className = '' }: DividerProps) {
  const classes = ['si-divider', tone === 'gold' ? 'si-divider--gold' : '', className]
    .filter(Boolean)
    .join(' ')

  return <hr className={classes} />
}
