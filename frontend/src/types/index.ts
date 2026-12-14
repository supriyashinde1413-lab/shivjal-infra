export type RouteKey =
  | 'home'
  | 'about'
  | 'services'
  | 'projects'
  | 'properties'
  | 'gallery'
  | 'reviews'
  | 'contact'

export interface RouteDefinition {
  key: RouteKey
  label: string
  path: string
}

export const SITE_ROUTES: readonly RouteDefinition[] = [
  { key: 'home', label: 'Home', path: '/' },
  { key: 'about', label: 'About Us', path: '/about' },
  { key: 'services', label: 'Our Services', path: '/services' },
  { key: 'projects', label: 'Our Projects', path: '/projects' },
  { key: 'properties', label: 'Properties', path: '/properties' },
  { key: 'gallery', label: 'Gallery', path: '/gallery' },
  { key: 'reviews', label: 'Reviews', path: '/reviews' },
  { key: 'contact', label: 'Contact Us', path: '/contact' },
] as const
