import facadeStudyImg from '@/assets/visuals/optimized/facade-twilight-study-full.jpg'
import pavilionTwilightImg from '@/assets/visuals/optimized/pavilion-twilight-study-full.jpg'
import travertineCraftImg from '@/assets/visuals/optimized/travertine-craft-study-full.jpg'

export type PropertyCategory = 'Residential' | 'Commercial' | 'Plots'
export type PropertyFilterCategory = 'All' | PropertyCategory
export type PropertyAvailability = 'Available' | 'Limited Availability' | 'Upcoming'
export type BudgetTierKey = 'all' | 'under-50l' | '50l-1cr' | '1cr-3cr' | 'above-3cr'

export interface BudgetTierDefinition {
  key: Exclude<BudgetTierKey, 'all'>
  label: string
  minLakhs: number
  maxLakhs: number
}

export interface PropertyGalleryItem {
  id: string
  src: string
  alt: string
  caption: string
  isSampleVisual: boolean
}

export interface PropertySpecRow {
  label: string
  value: string
}

export interface PropertyListing {
  id: string
  slug: string
  name: string
  category: PropertyCategory
  isVerified: boolean
  /** Verified location string; null until confirmed official data is supplied. */
  verifiedLocation: string | null
  locationDisplay: string
  /** Verified numeric price in INR Lakhs for budget filtering; null until official pricing is released. */
  verifiedPriceInLakhs: number | null
  priceDisplay: string
  sizeAndSpecsSummary: string
  /** Verified availability status for filtering; null until official inventory status is released. */
  verifiedAvailability: PropertyAvailability | null
  availabilityDisplay: string
  image: string
  imageAlt: string
  placeholderLabel: string
  placeholderTitle: string
  shortDescription: string
  overview: string
  gallery: readonly PropertyGalleryItem[]
  specifications: readonly PropertySpecRow[]
  highlights: readonly string[]
  mapCoordinatesLabel: string
  mapEmbedUrl?: string
  mapExternalUrl?: string
  approvalsNote: string
}

export interface PropertyFilterCriteria {
  category: PropertyFilterCategory
  location: string
  budget: BudgetTierKey
  availability: string
}

export interface SupportedPropertyFilters {
  categories: readonly PropertyFilterCategory[]
  locations: readonly string[]
  budgetTiers: readonly BudgetTierDefinition[]
  availabilities: readonly PropertyAvailability[]
  hasCategoryFilter: boolean
  hasLocationFilter: boolean
  hasBudgetFilter: boolean
  hasAvailabilityFilter: boolean
}

export const BUDGET_TIERS: readonly BudgetTierDefinition[] = [
  { key: 'under-50l', label: 'Under ₹50 Lakhs', minLakhs: 0, maxLakhs: 50 },
  { key: '50l-1cr', label: '₹50 Lakhs – ₹1 Cr', minLakhs: 50, maxLakhs: 100 },
  { key: '1cr-3cr', label: '₹1 Cr – ₹3 Cr', minLakhs: 100, maxLakhs: 300 },
  { key: 'above-3cr', label: '₹3 Cr & Above', minLakhs: 300, maxLakhs: Infinity },
] as const

/**
 * Actual verified SHIVJAL INFRA properties registry.
 * Populate this array only with official, verified property records
 * (real names, locations, prices, specifications, availability, and photography).
 */
export const VERIFIED_PROPERTIES: readonly PropertyListing[] = []

/**
 * Clearly marked sample placeholder entries displayed only when VERIFIED_PROPERTIES is empty.
 * Never fabricates prices, availability, locations, or specifications.
 */
export const PROPERTY_SAMPLE_PLACEHOLDERS: readonly PropertyListing[] = [
  {
    id: 'sample-property-residential-01',
    slug: 'sample-residential-residence-01',
    name: 'Sample Residential Listing 01',
    category: 'Residential',
    isVerified: false,
    verifiedLocation: null,
    locationDisplay: 'Location Pending Official Release',
    verifiedPriceInLakhs: null,
    priceDisplay: 'Price Pending Official Release',
    sizeAndSpecsSummary: 'Carpet Area & Configurations Pending Verification',
    verifiedAvailability: null,
    availabilityDisplay: 'Availability Pending Verification',
    image: facadeStudyImg,
    imageAlt: 'Sample architectural residential facade concept study in warm limestone and gold fins',
    placeholderLabel: 'Sample Placeholder · Residential',
    placeholderTitle: 'Awaiting Verified Residential Listing',
    shortDescription:
      'Sample placeholder template demonstrating how verified Shivjal Infra residences, floor configurations, and pricing appear once released.',
    overview:
      'This sample placeholder previews the Residential property discovery and detail presentation for SHIVJAL INFRA. Verified unit configurations, official pricing, possession timelines, and on-site photography will appear here as soon as confirmed property data is published.',
    gallery: [
      {
        id: 'prop-res-g1',
        src: facadeStudyImg,
        alt: 'Residential facade architectural concept study at dusk',
        caption: 'Sample Concept Visual · Exterior Facade Study',
        isSampleVisual: true,
      },
      {
        id: 'prop-res-g2',
        src: travertineCraftImg,
        alt: 'Travertine staircase and champagne-gold balustrade concept study',
        caption: 'Sample Concept Visual · Interior Craft Study',
        isSampleVisual: true,
      },
      {
        id: 'prop-res-g3',
        src: pavilionTwilightImg,
        alt: 'Courtyard pavilion and twilight water feature concept study',
        caption: 'Sample Concept Visual · Landscaped Courtyard Study',
        isSampleVisual: true,
      },
    ],
    specifications: [
      { label: 'Listing Status', value: 'Sample Placeholder — Awaiting Official Release' },
      { label: 'Property Category', value: 'Residential' },
      { label: 'Size & Configuration', value: 'Pending Verified Area & Unit Sheet' },
      { label: 'Indicative Price', value: 'Pending Official Price Schedule' },
      { label: 'Availability', value: 'Pending Verified Inventory Status' },
      { label: 'Regulatory / RERA Info', value: 'Pending Official Registration Number' },
    ],
    highlights: [
      'Structured layout prepared for verified unit sizes, floorplans, and carpet area specs',
      'Direct enquiry routing to the Shivjal Infra private advisory desk',
      'Interactive image gallery and location map slot ready for verified site coordinates',
    ],
    mapCoordinatesLabel: 'Verified Site Map & Coordinates Pending Official Release',
    approvalsNote:
      'Sample placeholder only. No price, availability, location, or specification has been fabricated.',
  },
  {
    id: 'sample-property-commercial-02',
    slug: 'sample-commercial-suite-02',
    name: 'Sample Commercial Listing 02',
    category: 'Commercial',
    isVerified: false,
    verifiedLocation: null,
    locationDisplay: 'Location Pending Official Release',
    verifiedPriceInLakhs: null,
    priceDisplay: 'Price Pending Official Release',
    sizeAndSpecsSummary: 'Floorplate & Frontage Specs Pending Verification',
    verifiedAvailability: null,
    availabilityDisplay: 'Availability Pending Verification',
    image: pavilionTwilightImg,
    imageAlt: 'Sample architectural commercial pavilion twilight concept study',
    placeholderLabel: 'Sample Placeholder · Commercial',
    placeholderTitle: 'Awaiting Verified Commercial Listing',
    shortDescription:
      'Sample placeholder template prepared for verified Shivjal Infra commercial spaces, retail frontages, and office suites.',
    overview:
      'This sample placeholder previews the Commercial property discovery experience for SHIVJAL INFRA. Official floorplate dimensions, parking allocations, pricing schedules, and unit availability will populate here once verified commercial listings are released.',
    gallery: [
      {
        id: 'prop-com-g1',
        src: pavilionTwilightImg,
        alt: 'Commercial arrival pavilion concept visual at twilight',
        caption: 'Sample Concept Visual · Arrival Plaza Study',
        isSampleVisual: true,
      },
      {
        id: 'prop-com-g2',
        src: facadeStudyImg,
        alt: 'Architectural commercial curtain wall and limestone elevation study',
        caption: 'Sample Concept Visual · Elevation & Glazing Study',
        isSampleVisual: true,
      },
      {
        id: 'prop-com-g3',
        src: travertineCraftImg,
        alt: 'Double-height lobby material study in travertine and bronze',
        caption: 'Sample Concept Visual · Lobby Material Study',
        isSampleVisual: true,
      },
    ],
    specifications: [
      { label: 'Listing Status', value: 'Sample Placeholder — Awaiting Official Release' },
      { label: 'Property Category', value: 'Commercial' },
      { label: 'Floorplate & Dimensions', value: 'Pending Verified Area & Frontage Specs' },
      { label: 'Indicative Price', value: 'Pending Official Price Schedule' },
      { label: 'Availability', value: 'Pending Verified Inventory Status' },
      { label: 'Regulatory / RERA Info', value: 'Pending Official Registration Number' },
    ],
    highlights: [
      'Prepared for retail showrooms, boutique workspaces, and commercial suites',
      'Structured specification table for ceiling height, parking, and power backup',
      'Private advisory enquiry form pre-linked to this commercial slot',
    ],
    mapCoordinatesLabel: 'Verified Site Map & Coordinates Pending Official Release',
    approvalsNote:
      'Sample placeholder only. No price, availability, location, or specification has been fabricated.',
  },
  {
    id: 'sample-property-plots-03',
    slug: 'sample-plotted-parcel-03',
    name: 'Sample Plotted Land Listing 03',
    category: 'Plots',
    isVerified: false,
    verifiedLocation: null,
    locationDisplay: 'Location Pending Official Release',
    verifiedPriceInLakhs: null,
    priceDisplay: 'Price Pending Official Release',
    sizeAndSpecsSummary: 'Plot Dimensions & Road Width Pending Verification',
    verifiedAvailability: null,
    availabilityDisplay: 'Availability Pending Verification',
    image: travertineCraftImg,
    imageAlt: 'Sample architectural material and site boundary study',
    placeholderLabel: 'Sample Placeholder · Plots',
    placeholderTitle: 'Awaiting Verified Plot Listing',
    shortDescription:
      'Sample placeholder template prepared for verified Shivjal Infra plotted developments, land parcels, and estate lots.',
    overview:
      'This sample placeholder previews the Plotted Land discovery layout for SHIVJAL INFRA. Verified plot sizes, road access widths, boundary infrastructure, official per-unit pricing, and parcel availability will be displayed once official land records are provided.',
    gallery: [
      {
        id: 'prop-plot-g1',
        src: travertineCraftImg,
        alt: 'Architectural material study representing estate craftsmanship',
        caption: 'Sample Concept Visual · Estate Material Study',
        isSampleVisual: true,
      },
      {
        id: 'prop-plot-g2',
        src: pavilionTwilightImg,
        alt: 'Open courtyard and landscape twilight study',
        caption: 'Sample Concept Visual · Landscape & Open Space Study',
        isSampleVisual: true,
      },
      {
        id: 'prop-plot-g3',
        src: facadeStudyImg,
        alt: 'Architectural boundary and entrance study',
        caption: 'Sample Concept Visual · Entrance & Perimeter Study',
        isSampleVisual: true,
      },
    ],
    specifications: [
      { label: 'Listing Status', value: 'Sample Placeholder — Awaiting Official Release' },
      { label: 'Property Category', value: 'Plots' },
      { label: 'Plot Area & Dimensions', value: 'Pending Verified Survey & Area Sheet' },
      { label: 'Indicative Price', value: 'Pending Official Price Schedule' },
      { label: 'Availability', value: 'Pending Verified Parcel Inventory' },
      { label: 'Land Title & Approvals', value: 'Pending Official Title & NA / Layout Details' },
    ],
    highlights: [
      'Structured for residential or investment land parcels with verified dimensions',
      'Location map panel ready for exact survey coordinates and approach roads',
      'Direct enquiry form for title overview and guided site inspection',
    ],
    mapCoordinatesLabel: 'Verified Site Map & Coordinates Pending Official Release',
    approvalsNote:
      'Sample placeholder only. No price, availability, location, or specification has been fabricated.',
  },
]

export const ALL_DISPLAY_PROPERTIES: readonly PropertyListing[] =
  VERIFIED_PROPERTIES.length > 0 ? VERIFIED_PROPERTIES : PROPERTY_SAMPLE_PLACEHOLDERS

export const DEFAULT_PROPERTY_FILTERS: PropertyFilterCriteria = {
  category: 'All',
  location: 'All',
  budget: 'all',
  availability: 'All',
}

/**
 * Derives only the filters actually supported by the provided property records.
 * Prevents showing empty or unsupported Location, Budget, or Availability controls.
 */
export function getSupportedPropertyFilters(
  properties: readonly PropertyListing[],
): SupportedPropertyFilters {
  const categoryOrder: readonly PropertyCategory[] = ['Residential', 'Commercial', 'Plots']
  const presentCategories = categoryOrder.filter((cat) =>
    properties.some((property) => property.category === cat),
  )

  const locations = Array.from(
    new Set(
      properties
        .map((property) => property.verifiedLocation?.trim())
        .filter((loc): loc is string => Boolean(loc)),
    ),
  ).sort((a, b) => a.localeCompare(b))

  const budgetTiers = BUDGET_TIERS.filter((tier) =>
    properties.some(
      (property) =>
        typeof property.verifiedPriceInLakhs === 'number' &&
        property.verifiedPriceInLakhs >= tier.minLakhs &&
        property.verifiedPriceInLakhs < tier.maxLakhs,
    ),
  )

  const availabilityOrder: readonly PropertyAvailability[] = [
    'Available',
    'Limited Availability',
    'Upcoming',
  ]
  const availabilities = availabilityOrder.filter((status) =>
    properties.some((property) => property.verifiedAvailability === status),
  )

  return {
    categories: presentCategories.length > 0 ? ['All', ...presentCategories] : [],
    locations,
    budgetTiers,
    availabilities,
    hasCategoryFilter: presentCategories.length > 1,
    hasLocationFilter: locations.length > 0,
    hasBudgetFilter: budgetTiers.length > 0,
    hasAvailabilityFilter: availabilities.length > 0,
  }
}

/** Filters property listings against active category, location, budget, and availability criteria. */
export function filterProperties(
  properties: readonly PropertyListing[],
  criteria: PropertyFilterCriteria,
): PropertyListing[] {
  const activeTier =
    criteria.budget === 'all'
      ? undefined
      : BUDGET_TIERS.find((tier) => tier.key === criteria.budget)

  return properties.filter((property) => {
    if (criteria.category !== 'All' && property.category !== criteria.category) {
      return false
    }

    if (criteria.location !== 'All' && property.verifiedLocation !== criteria.location) {
      return false
    }

    if (activeTier) {
      if (typeof property.verifiedPriceInLakhs !== 'number') {
        return false
      }
      if (
        property.verifiedPriceInLakhs < activeTier.minLakhs ||
        property.verifiedPriceInLakhs >= activeTier.maxLakhs
      ) {
        return false
      }
    }

    if (
      criteria.availability !== 'All' &&
      property.verifiedAvailability !== criteria.availability
    ) {
      return false
    }

    return true
  })
}

export function getPropertyBySlug(slug: string): PropertyListing | undefined {
  return ALL_DISPLAY_PROPERTIES.find((property) => property.slug === slug)
}
