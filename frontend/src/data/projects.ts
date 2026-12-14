import facadeStudyImg from '@/assets/visuals/optimized/facade-twilight-study-full.jpg'
import pavilionTwilightImg from '@/assets/visuals/optimized/pavilion-twilight-study-full.jpg'
import travertineCraftImg from '@/assets/visuals/optimized/travertine-craft-study-full.jpg'

export type ProjectCategory = 'Residential' | 'Commercial' | 'Mixed-Use'
export type ProjectFilterCategory = 'All' | ProjectCategory

export interface ProjectGalleryItem {
  id: string
  src: string
  alt: string
  caption: string
  isConceptVisual: boolean
}

export interface ProjectSpecRow {
  label: string
  value: string
}

export interface ProjectDetailItem {
  id: string
  slug: string
  name: string
  location: string
  category: ProjectCategory
  description: string
  verifiedStatus?: string
  statusDisplay: string
  image?: string
  imageAlt?: string
  placeholderLabel: string
  placeholderTitle: string
  isVerified: boolean
  overview: string
  gallery: readonly ProjectGalleryItem[]
  specifications: readonly ProjectSpecRow[]
  amenities: readonly string[]
  approvalsNote: string
  coordinatesLabel: string
  mapEmbedUrl?: string
}

export interface ProjectCardItem {
  id: string
  slug: string
  name: string
  location: string
  category: string
  verifiedStatus?: string
  image?: string
  imageAlt?: string
  placeholderLabel: string
  placeholderTitle: string
  isVerified: boolean
}

/**
 * Actual SHIVJAL INFRA projects registry.
 * Add verified projects here once official names, locations, approvals, statuses,
 * amenities, specifications, and authentic photographs/3D assets are provided.
 */
export const VERIFIED_PROJECTS: readonly ProjectDetailItem[] = []

/**
 * Structured portfolio showcase slots used while verified project records are pending.
 * Never claims unverified locations, approvals, amenities, or construction status.
 */
export const PROJECT_SHOWCASE_SLOTS: readonly ProjectDetailItem[] = [
  {
    id: 'project-slot-01',
    slug: 'verified-residential-showcase-01',
    name: 'Residential Portfolio Slot 01',
    location: 'Location Pending Verification',
    category: 'Residential',
    statusDisplay: 'Status Pending Verification',
    image: facadeStudyImg,
    imageAlt: 'Architectural concept study in warm limestone and champagne gold fins',
    placeholderLabel: 'Portfolio Slot 01 · 4:3',
    placeholderTitle: 'Awaiting Verified Project Render',
    isVerified: false,
    description:
      'Structured luxury residential portfolio template prepared for verified Shivjal Infra residences, floorplans, and site media.',
    overview:
      'This detail showcase is prepared for an upcoming or completed residential development by SHIVJAL INFRA. Verified architectural photography, unit configurations, location coordinates, and regulatory approvals will populate automatically once official records are supplied.',
    gallery: [
      {
        id: 'slot-01-g1',
        src: facadeStudyImg,
        alt: 'Twilight limestone and champagne-gold architectural facade study',
        caption: 'Architectural Concept Visual · Exterior Facade Study',
        isConceptVisual: true,
      },
      {
        id: 'slot-01-g2',
        src: travertineCraftImg,
        alt: 'Warm travertine staircase and gold balustrade study',
        caption: 'Architectural Concept Visual · Interior Material Study',
        isConceptVisual: true,
      },
      {
        id: 'slot-01-g3',
        src: pavilionTwilightImg,
        alt: 'Contemporary courtyard pavilion with twilight reflecting pool',
        caption: 'Architectural Concept Visual · Courtyard & Landscape Study',
        isConceptVisual: true,
      },
    ],
    specifications: [
      { label: 'Development Type', value: 'Residential (Slot 01 — Pending Confirmation)' },
      { label: 'Site Area & Configurations', value: 'Pending Verified Project Data' },
      { label: 'Structural & Finish Specs', value: 'Pending Verified Specification Sheet' },
      { label: 'Regulatory / RERA Status', value: 'Pending Official Registration Details' },
    ],
    amenities: [],
    approvalsNote: 'Official statutory approvals and registration numbers will appear only after verification.',
    coordinatesLabel: 'Site Coordinates Pending Verification',
  },
  {
    id: 'project-slot-02',
    slug: 'verified-commercial-showcase-02',
    name: 'Commercial Landmark Slot 02',
    location: 'Location Pending Verification',
    category: 'Commercial',
    statusDisplay: 'Status Pending Verification',
    image: pavilionTwilightImg,
    imageAlt: 'Architectural twilight pavilion study with reflecting pool',
    placeholderLabel: 'Portfolio Slot 02 · 4:3',
    placeholderTitle: 'Awaiting Verified Project Render',
    isVerified: false,
    description:
      'Structured commercial landmark portfolio template prepared for verified Shivjal Infra workspaces, retail plazas, and site specs.',
    overview:
      'Prepared to present commercial developments by SHIVJAL INFRA with full architectural clarity—covering facade elevations, floorplate circulation, site connectivity, and verified specifications.',
    gallery: [
      {
        id: 'slot-02-g1',
        src: pavilionTwilightImg,
        alt: 'Twilight architectural pavilion concept study',
        caption: 'Architectural Concept Visual · Arrival & Water Court',
        isConceptVisual: true,
      },
      {
        id: 'slot-02-g2',
        src: facadeStudyImg,
        alt: 'Limestone and glass architectural curtain-wall concept',
        caption: 'Architectural Concept Visual · Curtain Wall Detail',
        isConceptVisual: true,
      },
    ],
    specifications: [
      { label: 'Development Type', value: 'Commercial (Slot 02 — Pending Confirmation)' },
      { label: 'Floorplate & Parking', value: 'Pending Verified Project Data' },
      { label: 'MEP & Vertical Transit', value: 'Pending Verified Specification Sheet' },
      { label: 'Regulatory / RERA Status', value: 'Pending Official Registration Details' },
    ],
    amenities: [],
    approvalsNote: 'Official statutory approvals and registration numbers will appear only after verification.',
    coordinatesLabel: 'Site Coordinates Pending Verification',
  },
  {
    id: 'project-slot-03',
    slug: 'verified-mixed-use-showcase-03',
    name: 'Mixed-Use Masterplan Slot 03',
    location: 'Location Pending Verification',
    category: 'Mixed-Use',
    statusDisplay: 'Status Pending Verification',
    image: travertineCraftImg,
    imageAlt: 'Travertine architectural staircase and gold trim study',
    placeholderLabel: 'Portfolio Slot 03 · 4:3',
    placeholderTitle: 'Awaiting Verified Project Render',
    isVerified: false,
    description:
      'Structured masterplan showcase template prepared for integrated Shivjal Infra developments combining living, retail, and open courtyards.',
    overview:
      'Designed for multi-zone developments requiring interactive 3D masterplan previews, phased specifications, and verified location mapping.',
    gallery: [
      {
        id: 'slot-03-g1',
        src: travertineCraftImg,
        alt: 'Warm travertine interior stair concept',
        caption: 'Architectural Concept Visual · Atrium & Circulation',
        isConceptVisual: true,
      },
      {
        id: 'slot-03-g2',
        src: pavilionTwilightImg,
        alt: 'Twilight masterplan courtyard concept',
        caption: 'Architectural Concept Visual · Dusk Courtyard',
        isConceptVisual: true,
      },
    ],
    specifications: [
      { label: 'Development Type', value: 'Mixed-Use (Slot 03 — Pending Confirmation)' },
      { label: 'Phasing & Masterplan Area', value: 'Pending Verified Project Data' },
      { label: 'Landscape & Infrastructure', value: 'Pending Verified Specification Sheet' },
      { label: 'Regulatory / RERA Status', value: 'Pending Official Registration Details' },
    ],
    amenities: [],
    approvalsNote: 'Official statutory approvals and registration numbers will appear only after verification.',
    coordinatesLabel: 'Site Coordinates Pending Verification',
  },
]

export const ALL_DISPLAY_PROJECTS: readonly ProjectDetailItem[] =
  VERIFIED_PROJECTS.length > 0 ? VERIFIED_PROJECTS : PROJECT_SHOWCASE_SLOTS

export function getProjectBySlug(slug: string): ProjectDetailItem | undefined {
  return ALL_DISPLAY_PROJECTS.find((item) => item.slug === slug)
}

export const PROJECT_FILTER_CATEGORIES: readonly ProjectFilterCategory[] = [
  'All',
  'Residential',
  'Commercial',
  'Mixed-Use',
]

/** Homepage Section 3 summary cards (authentic-only metadata). */
export const FEATURED_PROJECTS: readonly ProjectCardItem[] = [
  {
    id: 'project-slot-01',
    slug: 'verified-residential-showcase-01',
    name: 'Verified Project Showcase 01',
    location: 'Location Pending Verification',
    category: 'Residential Residences',
    placeholderLabel: 'Portfolio Slot 01 · 4:3',
    placeholderTitle: 'Awaiting Verified Project Render',
    isVerified: false,
  },
  {
    id: 'project-slot-02',
    slug: 'verified-commercial-showcase-02',
    name: 'Verified Project Showcase 02',
    location: 'Location Pending Verification',
    category: 'Commercial Landmark',
    placeholderLabel: 'Portfolio Slot 02 · 4:3',
    placeholderTitle: 'Awaiting Verified Project Render',
    isVerified: false,
  },
  {
    id: 'project-slot-03',
    slug: 'verified-mixed-use-showcase-03',
    name: 'Verified Project Showcase 03',
    location: 'Location Pending Verification',
    category: 'Mixed-Use Development',
    placeholderLabel: 'Portfolio Slot 03 · 4:3',
    placeholderTitle: 'Awaiting Verified Project Render',
    isVerified: false,
  },
] as const
