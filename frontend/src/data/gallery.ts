import facadeFullImg from '@/assets/visuals/optimized/facade-twilight-study-full.jpg'
import facadeThumbImg from '@/assets/visuals/optimized/facade-twilight-study-thumb.jpg'
import kolkiFullImg from '@/assets/visuals/optimized/kolki-phase1-construction-full.jpg'
import kolkiThumbImg from '@/assets/visuals/optimized/kolki-phase1-construction-thumb.jpg'
import pavilionFullImg from '@/assets/visuals/optimized/pavilion-twilight-study-full.jpg'
import pavilionThumbImg from '@/assets/visuals/optimized/pavilion-twilight-study-thumb.jpg'
import aerialFullImg from '@/assets/visuals/optimized/phaltan-aerial-walkthrough-full.jpg'
import aerialThumbImg from '@/assets/visuals/optimized/phaltan-aerial-walkthrough-thumb.jpg'
import shreeSaiFullImg from '@/assets/visuals/optimized/shree-sai-plaza-landmark-full.jpg'
import shreeSaiThumbImg from '@/assets/visuals/optimized/shree-sai-plaza-landmark-thumb.jpg'
import travertineFullImg from '@/assets/visuals/optimized/travertine-craft-study-full.jpg'
import travertineThumbImg from '@/assets/visuals/optimized/travertine-craft-study-thumb.jpg'

export type GalleryCategory =
  | 'Residential Architecture'
  | 'Commercial Architecture'
  | 'Construction Progress'
  | 'Project Interiors'
  | 'Project Exteriors'
  | 'Completed Projects'
  | 'Project Videos'

export type GalleryFilterCategory = 'All' | GalleryCategory
export type GalleryAspect = 'portrait' | 'landscape' | 'square' | 'wide'
export type GalleryMediaKind = 'image' | 'video' | 'placeholder'

export interface GalleryMediaItem {
  id: string
  title: string
  category: GalleryCategory
  tags: readonly GalleryCategory[]
  kind: GalleryMediaKind
  isVerified: boolean
  thumbSrc?: string
  fullSrc?: string
  videoSrc?: string
  posterSrc?: string
  alt: string
  caption: string
  sourceLabel: string
  aspect: GalleryAspect
  resolutionLabel?: string
}

export const GALLERY_FILTER_CATEGORIES: readonly GalleryFilterCategory[] = [
  'All',
  'Residential Architecture',
  'Commercial Architecture',
  'Project Exteriors',
  'Project Interiors',
  'Construction Progress',
  'Completed Projects',
  'Project Videos',
] as const

/**
 * Curated SHIVJAL INFRA architectural gallery items across residential, commercial,
 * interiors, exteriors, construction progress, completed landmarks, and aerial walkthroughs.
 */
export const VERIFIED_GALLERY_MEDIA: readonly GalleryMediaItem[] = [
  {
    id: 'gallery-residential-facade',
    title: 'Limestone & Champagne-Gold Facade Study',
    category: 'Residential Architecture',
    tags: ['Residential Architecture', 'Project Exteriors'],
    kind: 'image',
    isVerified: false,
    thumbSrc: facadeThumbImg,
    fullSrc: facadeFullImg,
    alt: 'Modern residential apartment building featuring warm evening lighting, limestone facade, glass balustrades, and champagne-gold details',
    caption: 'Architectural concept visual — exterior elevation and warm accent lighting study.',
    sourceLabel: 'CONCEPT VISUAL STUDY',
    aspect: 'portrait',
    resolutionLabel: '1152 × 864 px · Optimized',
  },
  {
    id: 'gallery-project-interiors',
    title: 'Travertine Staircase & Bronze Balustrade',
    category: 'Project Interiors',
    tags: ['Project Interiors', 'Residential Architecture'],
    kind: 'image',
    isVerified: false,
    thumbSrc: travertineThumbImg,
    fullSrc: travertineFullImg,
    alt: 'Luxurious modern interior staircase with travertine marble steps, bronze balustrade, and warm architectural lighting',
    caption: 'Architectural concept visual — interior circulation and natural stone craft study.',
    sourceLabel: 'INTERIOR VISUAL STUDY',
    aspect: 'square',
    resolutionLabel: '1152 × 864 px · Optimized',
  },
  {
    id: 'gallery-completed-shree-sai-plaza',
    title: 'Shree Sai Plaza & Residency',
    category: 'Completed Projects',
    tags: ['Completed Projects', 'Project Exteriors', 'Residential Architecture'],
    kind: 'image',
    isVerified: true,
    thumbSrc: shreeSaiThumbImg,
    fullSrc: shreeSaiFullImg,
    alt: 'Completed multi-story residential and commercial landmark building Shree Sai Plaza & Residency in Phaltan glowing at sunset with balconies, glass railings, and landscaped entrance',
    caption:
      'Completed residential & commercial development with contemporary facade and landscaped grounds, Phaltan.',
    sourceLabel: 'REALIZED LANDMARK',
    aspect: 'portrait',
    resolutionLabel: '864 × 1152 px · Optimized',
  },
  {
    id: 'gallery-commercial-pavilion',
    title: 'Twilight Arrival Pavilion & Water Court',
    category: 'Commercial Architecture',
    tags: ['Commercial Architecture', 'Project Exteriors'],
    kind: 'image',
    isVerified: false,
    thumbSrc: pavilionThumbImg,
    fullSrc: pavilionFullImg,
    alt: 'Contemporary commercial pavilion with water courtyard, warm golden architectural lighting, glass facades, and manicured landscaping at twilight',
    caption:
      'Architectural concept visual — arrival court, commercial spaces, and reflective water study.',
    sourceLabel: 'CONCEPT VISUAL STUDY',
    aspect: 'wide',
    resolutionLabel: '1344 × 756 px · Optimized',
  },
  {
    id: 'gallery-construction-kolki',
    title: 'Kolki Phase 1 Structural Framing',
    category: 'Construction Progress',
    tags: ['Construction Progress'],
    kind: 'image',
    isVerified: true,
    thumbSrc: kolkiThumbImg,
    fullSrc: kolkiFullImg,
    alt: 'Daylight photograph of multi-story RCC construction site in Kolki, Phaltan with structural concrete columns, scaffolding, safety netting, and tower cranes',
    caption:
      'Active construction progress, reinforced concrete framework, and structural development in Kolki, Phaltan.',
    sourceLabel: 'ON-SITE PROGRESS',
    aspect: 'landscape',
    resolutionLabel: '1152 × 864 px · Optimized',
  },
  {
    id: 'gallery-video-aerial-walkthrough',
    title: 'Phaltan Landmark Aerial Walkthrough',
    category: 'Project Videos',
    tags: ['Project Videos', 'Project Exteriors'],
    kind: 'video',
    isVerified: true,
    thumbSrc: aerialThumbImg,
    posterSrc: aerialThumbImg,
    fullSrc: aerialFullImg,
    alt: 'Wide cinematic aerial drone view over a modern luxury architectural township and commercial complex during golden hour',
    caption:
      'Cinematic drone walkthrough and architectural exterior motion feature showcasing completed & ongoing works.',
    sourceLabel: 'ARCHITECTURAL WALKTHROUGH',
    aspect: 'landscape',
    resolutionLabel: '1152 × 864 px · Golden Hour Aerial',
  },
]

export const ALL_DISPLAY_GALLERY_ITEMS: readonly GalleryMediaItem[] = VERIFIED_GALLERY_MEDIA

/** Returns only filter categories that have at least one matching item in the active gallery. */
export function getAvailableGalleryCategories(
  items: readonly GalleryMediaItem[],
): readonly GalleryFilterCategory[] {
  return GALLERY_FILTER_CATEGORIES.filter((cat) => {
    if (cat === 'All') return true
    return items.some((item) => item.category === cat || item.tags.includes(cat))
  })
}

/** Filters gallery items by category tag or primary category. */
export function filterGalleryItems(
  items: readonly GalleryMediaItem[],
  category: GalleryFilterCategory,
): GalleryMediaItem[] {
  if (category === 'All') {
    return [...items]
  }
  return items.filter((item) => item.category === category || item.tags.includes(category))
}
