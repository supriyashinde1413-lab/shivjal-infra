import { MapPin, X } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { useEffect } from 'react'
import { Badge } from '@/components/ui'
import type { PropertyListing } from '@/data'
import { usePrefersReducedMotion } from '@/hooks'
import { PropertyEnquiryForm } from './PropertyEnquiryForm'

export interface PropertyEnquiryModalProps {
  property: PropertyListing | null
  onClose: () => void
}

/** Accessible quick-enquiry modal triggered directly from Property Cards. */
export function PropertyEnquiryModal({ property, onClose }: PropertyEnquiryModalProps) {
  const reducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    if (!property) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [property, onClose])

  return (
    <AnimatePresence>
      {property && (
        <motion.div
          className="si-modal-backdrop"
          role="presentation"
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0.01 : 0.25 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              onClose()
            }
          }}
        >
          <motion.div
            className="si-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="si-property-modal-title"
            initial={reducedMotion ? false : { opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: reducedMotion ? 0.01 : 0.32, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="si-modal__header">
              <div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '0.55rem' }}>
                  <Badge tone="gold">{property.category}</Badge>
                  {!property.isVerified && <Badge tone="navy">Sample Placeholder</Badge>}
                </div>
                <h2 id="si-property-modal-title" className="font-display si-modal__title">
                  Enquire: {property.name}
                </h2>
                <p className="si-modal__subtitle">
                  <MapPin size={13} aria-hidden="true" />
                  <span>{property.locationDisplay}</span>
                </p>
              </div>

              <button
                type="button"
                className="si-modal__close"
                aria-label="Close enquiry modal"
                onClick={onClose}
              >
                <X size={18} />
              </button>
            </div>

            <div className="si-modal__body">
              <PropertyEnquiryForm property={property} compact onSuccessClose={onClose} />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
