export interface CustomerReview {
  id: string
  /** Display name — rendered only when namePermissionGranted is explicitly true. */
  clientName: string
  namePermissionGranted?: boolean
  roleOrProject: string
  projectAssociation?: string
  quote: string
  verifiedDate?: string
  /** Optional client portrait — rendered only when photoPermissionGranted is explicitly true. */
  photoUrl?: string
  photoPermissionGranted?: boolean
  isVerifiedRecord?: boolean
}

export interface ReviewPlaceholderSlot {
  id: string
  slotNumber: string
  categoryLabel: string
  projectAssociationLabel: string
  feedbackNotice: string
  permissionNotice: string
}

export interface TrustTransparencyPillar {
  number: string
  title: string
  detail: string
}

/**
 * Authentic customer reviews only.
 * Keep empty until verified client testimonials with permission are supplied by SHIVJAL INFRA.
 * Never add fabricated quotes, invented names, or synthetic star ratings.
 */
export const VERIFIED_REVIEWS: readonly CustomerReview[] = []

/**
 * Clearly marked placeholder slots shown only while VERIFIED_REVIEWS is empty.
 */
export const REVIEW_SHOWCASE_PLACEHOLDERS: readonly ReviewPlaceholderSlot[] = [
  {
    id: 'review-slot-01',
    slotNumber: '01',
    categoryLabel: 'Residential Homeowner Slot',
    projectAssociationLabel: 'Project Association Pending Verification',
    feedbackNotice:
      'Reserved for verified residential client feedback covering design clarity, build quality, and handover experience.',
    permissionNotice: 'Customer name & photograph published only with explicit client permission.',
  },
  {
    id: 'review-slot-02',
    slotNumber: '02',
    categoryLabel: 'Commercial Partner Slot',
    projectAssociationLabel: 'Project Association Pending Verification',
    feedbackNotice:
      'Reserved for verified commercial buyer or business partner reflections on site planning and delivery discipline.',
    permissionNotice: 'Customer name & photograph published only with explicit client permission.',
  },
  {
    id: 'review-slot-03',
    slotNumber: '03',
    categoryLabel: 'Advisory & Land Client Slot',
    projectAssociationLabel: 'Project Association Pending Verification',
    feedbackNotice:
      'Reserved for verified client perspectives on transparent documentation, site visits, and advisory guidance.',
    permissionNotice: 'Customer name & photograph published only with explicit client permission.',
  },
] as const

export const TRUST_TRANSPARENCY_PILLARS: readonly TrustTransparencyPillar[] = [
  {
    number: '01',
    title: 'Zero Fabricated Reviews',
    detail:
      'Every published testimonial comes strictly from verified Shivjal Infra clients—never generated quotes or inflated ratings.',
  },
  {
    number: '02',
    title: 'Permission-First Identity',
    detail:
      'Client names and photographs appear only with explicit written consent, respecting family and partner privacy.',
  },
  {
    number: '03',
    title: 'Verified Project Context',
    detail:
      'Each authentic review is paired with its corresponding project association so prospective buyers see real context.',
  },
] as const

/** Helper returning display-safe client attribution respecting name permission. */
export function getDisplayReviewerName(review: CustomerReview): string {
  return review.namePermissionGranted === false ? 'Verified Client (Name Withheld)' : review.clientName
}

/** Helper returning true only when a customer photograph exists and permission is granted. */
export function canDisplayReviewerPhoto(review: CustomerReview): boolean {
  return Boolean(review.photoUrl && review.photoPermissionGranted === true)
}
