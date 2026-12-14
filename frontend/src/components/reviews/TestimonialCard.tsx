import { Building2, Quote, ShieldCheck, UserCheck } from 'lucide-react'
import { motion } from 'framer-motion'
import { ArchitecturalCard, Badge, Divider } from '@/components/ui'
import {
  canDisplayReviewerPhoto,
  getDisplayReviewerName,
  type CustomerReview,
  type ReviewPlaceholderSlot,
} from '@/data'
import { usePrefersReducedMotion } from '@/hooks'

export interface TestimonialCardProps {
  review?: CustomerReview
  placeholder?: ReviewPlaceholderSlot
  index?: number
}

/** Premium testimonial card rendering either a permission-verified client review or a clearly marked placeholder slot. */
export function TestimonialCard({ review, placeholder, index = 0 }: TestimonialCardProps) {
  const reducedMotion = usePrefersReducedMotion()

  const cardMotionProps = {
    initial: reducedMotion ? false : { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: {
      duration: reducedMotion ? 0.01 : 0.45,
      delay: reducedMotion ? 0 : Math.min(index * 0.08, 0.24),
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }

  if (review) {
    const showPhoto = canDisplayReviewerPhoto(review)
    const displayName = getDisplayReviewerName(review)
    const projectLabel = review.projectAssociation ?? review.roleOrProject

    return (
      <motion.div {...cardMotionProps} style={{ display: 'flex' }}>
        <ArchitecturalCard className="si-testimonial-card">
          <div className="si-testimonial-card__top">
            <Quote size={22} color="var(--color-champagne-gold)" aria-hidden="true" />
            <Badge tone="gold">
              <ShieldCheck size={12} aria-hidden="true" />
              <span>Verified Review</span>
            </Badge>
          </div>

          <blockquote className="si-testimonial-card__quote">&ldquo;{review.quote}&rdquo;</blockquote>

          <Divider />

          <div className="si-testimonial-card__author">
            {showPhoto && review.photoUrl ? (
              <img
                src={review.photoUrl}
                alt={displayName}
                className="si-testimonial-card__avatar"
                loading="lazy"
              />
            ) : (
              <div className="si-testimonial-card__avatar-slot" aria-hidden="true">
                <UserCheck size={18} color="#8A6C3A" />
              </div>
            )}

            <div className="si-testimonial-card__author-meta">
              <p className="si-testimonial-card__name">{displayName}</p>
              <p className="si-testimonial-card__project">
                <Building2 size={12} aria-hidden="true" />
                <span>{projectLabel}</span>
              </p>
              {review.verifiedDate && (
                <p className="si-testimonial-card__date">{review.verifiedDate}</p>
              )}
            </div>
          </div>
        </ArchitecturalCard>
      </motion.div>
    )
  }

  if (!placeholder) return null

  return (
    <motion.div {...cardMotionProps} style={{ display: 'flex' }}>
      <ArchitecturalCard className="si-testimonial-card si-testimonial-card--placeholder">
        <div className="si-testimonial-card__top">
          <span className="si-testimonial-card__slot-num tabular-nums">
            Slot {placeholder.slotNumber}
          </span>
          <Badge tone="navy">Placeholder · Pending Review</Badge>
        </div>

        <div className="si-testimonial-card__quote-placeholder">
          <Quote size={20} color="#8A6C3A" aria-hidden="true" />
          <p>{placeholder.feedbackNotice}</p>
        </div>

        <Divider />

        <div className="si-testimonial-card__author">
          <div className="si-testimonial-card__avatar-slot" aria-hidden="true">
            <UserCheck size={18} color="#8A6C3A" />
          </div>
          <div className="si-testimonial-card__author-meta">
            <p className="si-testimonial-card__name">{placeholder.categoryLabel}</p>
            <p className="si-testimonial-card__project">
              <Building2 size={12} aria-hidden="true" />
              <span>{placeholder.projectAssociationLabel}</span>
            </p>
            <p className="si-testimonial-card__date">{placeholder.permissionNotice}</p>
          </div>
        </div>
      </ArchitecturalCard>
    </motion.div>
  )
}
