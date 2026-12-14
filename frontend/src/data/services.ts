export type ServiceIconKey = 'residential' | 'commercial' | 'infrastructure' | 'advisory'

export type CatalogServiceIconKey =
  | 'development'
  | 'residential'
  | 'commercial'
  | 'property-dev'
  | 'consultation'
  | 'assistance'

export type ServiceFilterCategory = 'all' | 'development-construction' | 'advisory-assistance'

export interface ServicePreviewItem {
  id: string
  icon: ServiceIconKey
  title: string
  summary: string
  tag: string
  placeholderLabel: string
}

export interface CatalogServiceItem {
  id: string
  number: string
  icon: CatalogServiceIconKey
  visualVariant: ServiceIconKey
  category: Exclude<ServiceFilterCategory, 'all'>
  categoryLabel: string
  title: string
  tagline: string
  description: string
  focusPoints: readonly string[]
}

export const HOME_SERVICES_PREVIEW: readonly ServicePreviewItem[] = [
  {
    id: 'residential-architecture',
    icon: 'residential',
    title: 'Luxury Residential Living',
    summary:
      'Low-density residences and thoughtfully proportioned living environments crafted for privacy, light, and daily comfort.',
    tag: 'Residences',
    placeholderLabel: 'Residential Concept · 16:10',
  },
  {
    id: 'commercial-landmarks',
    icon: 'commercial',
    title: 'Contemporary Commercial Spaces',
    summary:
      'Architectural workplaces and retail destinations engineered for strong street presence, clean circulation, and longevity.',
    tag: 'Commercial',
    placeholderLabel: 'Commercial Concept · 16:10',
  },
  {
    id: 'infrastructure-delivery',
    icon: 'infrastructure',
    title: 'Infrastructure & Site Execution',
    summary:
      'Disciplined civil engineering, site planning, and turnkey structural execution grounded in safety and quality control.',
    tag: 'Engineering',
    placeholderLabel: 'Engineering Concept · 16:10',
  },
  {
    id: 'private-advisory',
    icon: 'advisory',
    title: 'Private Client Advisory',
    summary:
      'Personalized site visits, transparent specification walkthroughs, and end-to-end guidance from inquiry through handover.',
    tag: 'Advisory',
    placeholderLabel: 'Advisory Concept · 16:10',
  },
] as const

/**
 * Structured service catalog aligned with real estate development, construction,
 * consultation, and assistance capabilities. Confirm active company offerings directly
 * with SHIVJAL INFRA before final publication.
 */
export const SERVICES_CATALOG: readonly CatalogServiceItem[] = [
  {
    id: 'real-estate-development',
    number: '01',
    icon: 'development',
    visualVariant: 'residential',
    category: 'development-construction',
    categoryLabel: 'Development',
    title: 'Real Estate Development',
    tagline: 'End-to-end site vision, planning, and landmark creation.',
    description:
      'Comprehensive development stewardship uniting land evaluation, architectural master planning, coordinated engineering, and refined delivery.',
    focusPoints: [
      'Site feasibility & spatial master planning',
      'Coordinated architectural & structural design',
      'Milestone-driven delivery governance',
    ],
  },
  {
    id: 'residential-construction',
    number: '02',
    icon: 'residential',
    visualVariant: 'residential',
    category: 'development-construction',
    categoryLabel: 'Construction',
    title: 'Residential Construction',
    tagline: 'Thoughtfully crafted homes built for light, calm, and longevity.',
    description:
      'Execution of modern residential spaces combining disciplined structural concrete work, attentive finishing, and comfortable everyday ergonomics.',
    focusPoints: [
      'Structural quality & waterproofing discipline',
      'Daylight, ventilation & functional layouts',
      'Refined exterior & interior finish execution',
    ],
  },
  {
    id: 'commercial-construction',
    number: '03',
    icon: 'commercial',
    visualVariant: 'commercial',
    category: 'development-construction',
    categoryLabel: 'Construction',
    title: 'Commercial Construction',
    tagline: 'Purpose-built business spaces with architectural poise.',
    description:
      'Construction of contemporary retail and workspace environments emphasizing street presence, efficient floorplates, and enduring utility systems.',
    focusPoints: [
      'High-visibility architectural facades',
      'Efficient circulation & MEP integration',
      'Durable commercial-grade specifications',
    ],
  },
  {
    id: 'property-development',
    number: '04',
    icon: 'property-dev',
    visualVariant: 'infrastructure',
    category: 'development-construction',
    categoryLabel: 'Development',
    title: 'Property Development',
    tagline: 'Transforming plots and sites into cohesive, enduring assets.',
    description:
      'Structured planning and development execution focused on optimizing site potential, aesthetic harmony, and long-term asset resilience.',
    focusPoints: [
      'Plot optimization & layout planning',
      'Infrastructure & site utilities readiness',
      'Cohesive landscape & arrival experience',
    ],
  },
  {
    id: 'property-consultation',
    number: '05',
    icon: 'consultation',
    visualVariant: 'advisory',
    category: 'advisory-assistance',
    categoryLabel: 'Advisory',
    title: 'Property Consultation',
    tagline: 'Clarity-driven guidance tailored to buyers and landowners.',
    description:
      'Informed real estate consultation helping clients evaluate project specifications, spatial suitability, and development alignment with confidence.',
    focusPoints: [
      'Requirement discovery & unit suitability',
      'Specification & layout walkthroughs',
      'Guided project comparisons & site visits',
    ],
  },
  {
    id: 'property-assistance',
    number: '06',
    icon: 'assistance',
    visualVariant: 'advisory',
    category: 'advisory-assistance',
    categoryLabel: 'Client Care',
    title: 'Property Assistance',
    tagline: 'Attentive support from first inquiry through handover.',
    description:
      'Dedicated coordination for documentation checklists, site visits, milestone updates, and seamless handover support.',
    focusPoints: [
      'Structured documentation coordination',
      'Scheduled private site inspection support',
      'Responsive post-inquiry & handover desk',
    ],
  },
] as const

export const SERVICE_ENGAGEMENT_STEPS = [
  {
    step: '01',
    title: 'Initial Consultation',
    detail: 'Understanding your residential, commercial, or site goals during a private conversation.',
  },
  {
    step: '02',
    title: 'Site & Specification Review',
    detail: 'Reviewing location context, architectural plans, material standards, and timelines.',
  },
  {
    step: '03',
    title: 'Execution & Guided Handover',
    detail: 'Maintaining transparent progress updates and structured assistance through completion.',
  },
] as const
