export interface MetricItemProps {
  value: string
  label: string
  className?: string
}

/** Editorial metric lockup with display numeral and uppercase architectural label. */
export function MetricItem({ value, label, className = '' }: MetricItemProps) {
  return (
    <div className={['si-metric', className].filter(Boolean).join(' ')}>
      <span className="si-metric__value">{value}</span>
      <span className="si-metric__label">{label}</span>
    </div>
  )
}
