import { ArrowRight } from 'lucide-react'
import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link, type LinkProps } from 'react-router-dom'

export type ButtonVariant = 'primary' | 'navy' | 'outline' | 'ghost'
export type ButtonSize = 'sm' | 'md' | 'lg'

interface BaseButtonProps {
  variant?: ButtonVariant
  size?: ButtonSize
  showArrow?: boolean
  icon?: ReactNode
  children: ReactNode
  className?: string
}

export type ButtonProps = BaseButtonProps & ButtonHTMLAttributes<HTMLButtonElement>

export type LinkButtonProps = BaseButtonProps & LinkProps

function buildButtonClasses(variant: ButtonVariant, size: ButtonSize, className: string) {
  return ['si-btn', `si-btn--${variant}`, size !== 'md' ? `si-btn--${size}` : '', className]
    .filter(Boolean)
    .join(' ')
}

function renderContent(children: ReactNode, icon?: ReactNode, showArrow = false) {
  return (
    <>
      {icon && <span className="si-btn__icon">{icon}</span>}
      <span>{children}</span>
      {showArrow && (
        <span className="si-btn__icon si-btn__icon--arrow" aria-hidden="true">
          <ArrowRight size={15} />
        </span>
      )}
    </>
  )
}

/** Tactile architectural button with refined surface contrast and directional arrow hover. */
export function Button({
  variant = 'primary',
  size = 'md',
  showArrow = false,
  icon,
  children,
  className = '',
  type = 'button',
  ...rest
}: ButtonProps) {
  return (
    <button type={type} className={buildButtonClasses(variant, size, className)} {...rest}>
      {renderContent(children, icon, showArrow)}
    </button>
  )
}

/** Router-linked architectural button matching the Button visual system. */
export function LinkButton({
  variant = 'primary',
  size = 'md',
  showArrow = false,
  icon,
  children,
  className = '',
  ...rest
}: LinkButtonProps) {
  return (
    <Link className={buildButtonClasses(variant, size, className)} {...rest}>
      {renderContent(children, icon, showArrow)}
    </Link>
  )
}
