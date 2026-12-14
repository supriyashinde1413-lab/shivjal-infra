import { Compass } from 'lucide-react'
import type { ReactNode } from 'react'

export type FrameRatio = '16-10' | '4-3' | '3-4' | '1-1' | '21-9'

export interface ArchitecturalFrameProps {
  src?: string
  alt?: string
  ratio?: FrameRatio
  zoomOnHover?: boolean
  placeholderLabel?: string
  placeholderTitle?: string
  captionLeft?: string
  captionRight?: ReactNode
  className?: string
}

/** Aspect-locked architectural image frame with blueprint fallback when no verified media exists. */
export function ArchitecturalFrame({
  src,
  alt = '',
  ratio = '16-10',
  zoomOnHover = true,
  placeholderLabel = 'Architectural Media Slot',
  placeholderTitle = 'Awaiting Verified Photography / Render',
  captionLeft,
  captionRight,
  className = '',
}: ArchitecturalFrameProps) {
  const classes = [
    'si-frame',
    `si-frame--${ratio}`,
    src && zoomOnHover ? 'si-frame--zoom' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={classes}>
      {src ? (
        <>
          <img src={src} alt={alt} className="si-frame__img" loading="lazy" decoding="async" />
          {(captionLeft || captionRight) && (
            <div className="si-frame__overlay">
              <div className="si-frame__caption">
                <span>{captionLeft}</span>
                {captionRight && <span>{captionRight}</span>}
              </div>
            </div>
          )}
        </>
      ) : (
        <div className="si-frame__blueprint" role="img" aria-label={placeholderTitle}>
          <Compass size={22} color="var(--color-champagne-gold)" aria-hidden="true" />
          <span className="si-frame__blueprint-label">{placeholderLabel}</span>
          <span className="si-frame__blueprint-title">{placeholderTitle}</span>
        </div>
      )}
    </div>
  )
}
