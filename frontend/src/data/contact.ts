import { companyInfo } from './company'

export interface OfficialContactConfig {
  legalName: string
  cin: string
  phone: string | null
  email: string | null
  address: string | null
  mapQuery: string
  workingHours: string | null
  whatsappNumber: string | null
  googleMapsEmbedUrl: string | null
  googleMapsLinkUrl: string | null
  contactFormEndpoint: string | null
  siteVisitEndpoint: string | null
}

function readEnvString(value: unknown): string | null {
  if (typeof value !== 'string') return null
  const trimmed = value.trim()
  return trimmed.length > 0 ? trimmed : null
}

const resolvedAddress = readEnvString(import.meta.env.VITE_COMPANY_ADDRESS) ?? companyInfo.address
const resolvedMapQuery = readEnvString(import.meta.env.VITE_COMPANY_MAP_QUERY) ?? companyInfo.mapQuery

/**
 * Official SHIVJAL INFRA contact details & form service endpoints.
 * Pulls dynamically from central `companyInfo` with optional `VITE_*` environment overrides.
 */
export const OFFICIAL_CONTACT_INFO: OfficialContactConfig = {
  legalName: companyInfo.legalName,
  cin: companyInfo.cin,
  phone: readEnvString(import.meta.env.VITE_COMPANY_PHONE) ?? companyInfo.phone,
  email: readEnvString(import.meta.env.VITE_COMPANY_EMAIL) ?? companyInfo.email,
  address: resolvedAddress,
  mapQuery: resolvedMapQuery,
  workingHours: readEnvString(import.meta.env.VITE_COMPANY_HOURS),
  whatsappNumber: readEnvString(import.meta.env.VITE_WHATSAPP_NUMBER) ?? companyInfo.whatsapp,
  googleMapsEmbedUrl:
    readEnvString(import.meta.env.VITE_GOOGLE_MAPS_EMBED_URL) ??
    `https://www.google.com/maps?q=${encodeURIComponent(resolvedMapQuery)}&output=embed`,
  googleMapsLinkUrl:
    readEnvString(import.meta.env.VITE_GOOGLE_MAPS_URL) ??
    `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(resolvedMapQuery)}`,
  contactFormEndpoint: readEnvString(import.meta.env.VITE_CONTACT_FORM_ENDPOINT),
  siteVisitEndpoint:
    readEnvString(import.meta.env.VITE_SITE_VISIT_ENDPOINT) ??
    readEnvString(import.meta.env.VITE_CONTACT_FORM_ENDPOINT),
}

export const ENQUIRY_INTEREST_OPTIONS = [
  'Residential Property',
  'Commercial Property',
  'Plotted Development',
  'Property Consultation',
  'Site Visit & General Advisory',
] as const

/** Formats a configured phone string into a tel: href, stripping spaces/punctuation safely. */
export function buildTelHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, '')}`
}

/** Formats a configured WhatsApp number into a valid https://wa.me/ URL. */
export function buildWhatsAppUrl(whatsappNumber: string, text?: string): string {
  const digits = whatsappNumber.replace(/\D/g, '')
  const base = `https://wa.me/${digits}`
  if (!text) return base
  return `${base}?text=${encodeURIComponent(text)}`
}
