import { Building2, ChevronLeft, ChevronRight, Quote, ShieldCheck, UserCheck } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { useRef, useState, type TouchEvent } from 'react'
import { Badge } from '@/components/ui'
import {
  canDisplayReviewerPhoto,
  getDisplayReviewerName,
  type CustomerReview,
  type ReviewPlaceholderSlot,
} from '@/data'
import { usePrefersReducedMotion } from '@/hooks'

export interface TestimonialCarouselProps {
  reviews: readonly CustomerReview[]
  placeholders: readonly ReviewPlaceholderSlot[]
}

/** Interactive spotlight testimonial carousel with smooth directional transitions and touch swipe support. */
export function TestimonialCarousel({ reviews, placeholders }: TestimonialCarouselProps) {
  const reducedMotion = usePrefersReducedMotion()
  const hasVerified = reviews.length > 0
  const total = hasVerified ? reviews.length : placeholders.length
  const [activeIndex, setActiveIndex] = useState(0)
  const [direction, setDirection] = useState<1 | -1>(1)
  const touchStartX = useRef<number | null>(null)

  const safeIndex = total > 0 ? activeIndex % total : 0

  const handlePrev = () => {
    if (total <= 1) return
    setDirection(-1)
    setActiveIndex((prev) => (prev - 1 + total) % total)
  }

  const handleNext = () => {
    if (total <= 1) return
    setDirection(1)
    setActiveIndex((prev) => (prev + 1) % total)
  }

  const handleSelect = (idx: number) => {
    if (idx === safeIndex) return
    setDirection(idx > safeIndex ? 1 : -1)
    setActiveIndex(idx)
  }

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.touches[0]?.clientX ?? null
  }

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || total <= 1) return
    const endX = event.changedTouches[0]?.clientX ?? touchStartX.current
    const delta = endX - touchStartX.current
    touchStartX.current = null
    if (Math.abs(delta) < 48) return
    if (delta > 0) {
      handlePrev()
    } else {
      handleNext()
    }
  }

  const activeReview = hasVerified ? reviews[safeIndex] : undefined
  const activePlaceholder = !hasVerified ? placeholders[safeIndex] : undefined
  const slideKey = activeReview?.id ?? activePlaceholder?.id ?? 'empty'

  return (
    <div
      className="si-review-carousel"
      aria-roledescription="carousel"
      aria-label="Client Testimonials Spotlight"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="si-review-carousel__stage">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={slideKey}
            className="si-review-carousel__slide"
            initial={reducedMotion ? false : { opacity: 0, x: direction * 28 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, x: -direction * 28 }}
            transition={{ duration: reducedMotion ? 0.01 : 0.36, ease: [0.22, 1, 0.36, 1] }}
          >
            {activeReview ? (
              <>
                <div className="si-review-carousel__badges">
                  <Badge tone="gold">
                    <ShieldCheck size={12} aria-hidden="true" />
                    <span>Verified Client Review</span>
                  </Badge>
                  <span className="si-review-carousel__counter tabular-nums">
                    {String(safeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                  </span>
                </div>

                <Quote size={28} color="var(--color-champagne-gold)" aria-hidden="true" />

                <blockquote className="si-review-carousel__quote">
                  &ldquo;{activeReview.quote}&rdquo;
                </blockquote>

                <div className="si-review-carousel__footer">
                  <div className="si-testimonial-card__author">
                    {canDisplayReviewerPhoto(activeReview) && activeReview.photoUrl ? (
                      <img
                        src={activeReview.photoUrl}
                        alt={getDisplayReviewerName(activeReview)}
                        className="si-testimonial-card__avatar"
                      />
                    ) : (
                      <div className="si-testimonial-card__avatar-slot si-testimonial-card__avatar-slot--dark" aria-hidden="true">
                        <UserCheck size={18} color="var(--color-champagne-gold)" />
                      </div>
                    )}
                    <div>
                      <p className="si-review-carousel__name">
                        {getDisplayReviewerName(activeReview)}
                      </p>
                      <p className="si-review-carousel__project">
                        <Building2 size={13} aria-hidden="true" />
                        <span>{activeReview.projectAssociation ?? activeReview.roleOrProject}</span>
                      </p>
                    </div>
                  </div>
                </div>
              </>
            ) : activePlaceholder ? (
              <>
                <div className="si-review-carousel__badges">
                  <Badge tone="gold">Future Review Placeholder · Slot {activePlaceholder.slotNumber}</Badge>
                  <span className="si-review-carousel__counter tabular-nums">
                    {String(safeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                  </span>
                </div>

                <Quote size={28} color="var(--color-champagne-gold)" aria-hidden="true" />

                <blockquote className="si-review-carousel__quote si-review-carousel__quote--placeholder">
                  {activePlaceholder.feedbackNotice}
                </blockquote>

                <div className="si-review-carousel__footer">
                  <div className="si-testimonial-card__author">
                    <div
                      className="si-testimonial-card__avatar-slot si-testimonial-card__avatar-slot--dark"
                      aria-hidden="true"
                    >
                      <UserCheck size={18} color="var(--color-champagne-gold)" />
                    </div>
                    <div>
                      <p className="si-review-carousel__name">{activePlaceholder.categoryLabel}</p>
                      <p className="si-review-carousel__project">
                        <Building2 size={13} aria-hidden="true" />
                        <span>{activePlaceholder.projectAssociationLabel}</span>
                      </p>
                      <p className="si-review-carousel__permission">
                        {activePlaceholder.permissionNotice}
                      </p>
                    </div>
                  </div>
                </div>
              </>
            ) : null}
          </motion.div>
        </AnimatePresence>
      </div>

      {total > 1 && (
        <div className="si-review-carousel__controls">
          <div className="si-review-carousel__dots" role="tablist" aria-label="Select Testimonial Slide">
            {Array.from({ length: total }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                role="tab"
                aria-selected={idx === safeIndex}
                aria-label={`Show testimonial ${idx + 1} of ${total}`}
                className={[
                  'si-lightbox__dot',
                  idx === safeIndex ? 'si-lightbox__dot--active' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
                onClick={() => handleSelect(idx)}
              />
            ))}
          </div>

          <div className="si-review-carousel__arrows">
            <button
              type="button"
              className="si-review-carousel__arrow"
              aria-label="Previous testimonial"
              onClick={handlePrev}
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              className="si-review-carousel__arrow"
              aria-label="Next testimonial"
              onClick={handleNext}
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
