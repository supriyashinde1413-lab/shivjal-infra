export type SubmissionFailureReason = 'unconfigured' | 'server_error' | 'network_error'

export type SubmissionResult =
  | {
      ok: true
      message: string
    }
  | {
      ok: false
      reason: SubmissionFailureReason
      message: string
    }

export interface ContactEnquiryPayload {
  type: 'smart_enquiry'
  fullName: string
  mobileNumber: string
  emailAddress: string
  interestedIn: string
  preferredProject: string
  message: string
  submittedAt: string
}

export interface SiteVisitPayload {
  type: 'site_visit_request'
  name: string
  phoneNumber: string
  interestedProject: string
  preferredVisitDate: string
  additionalMessage: string
  submittedAt: string
}

export interface PropertyEnquiryPayload {
  type: 'property_enquiry'
  propertyName: string
  propertyCategory: string
  fullName: string
  phone: string
  email: string
  interestType: string
  message: string
  submittedAt: string
}

export type FormPayload = ContactEnquiryPayload | SiteVisitPayload | PropertyEnquiryPayload

/**
 * Submits contact or site-visit payloads strictly to a configured backend or form service URL.
 * Never returns success when no endpoint is configured or when the server request fails.
 */
export async function submitToFormService(
  endpoint: string | null,
  payload: FormPayload,
  fetchImpl: typeof fetch = fetch,
): Promise<SubmissionResult> {
  if (!endpoint || endpoint.trim().length === 0) {
    return {
      ok: false,
      reason: 'unconfigured',
      message:
        'Submission could not be delivered because no live backend or form service endpoint is configured yet.',
    }
  }

  try {
    const response = await fetchImpl(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    })

    if (!response.ok) {
      return {
        ok: false,
        reason: 'server_error',
        message: `The form service returned an error (HTTP ${response.status}). Please try again shortly.`,
      }
    }

    return {
      ok: true,
      message:
        payload.type === 'site_visit_request'
          ? 'Your site visit request has been submitted to the Shivjal Infra advisory desk.'
          : 'Your enquiry has been submitted to the Shivjal Infra advisory desk.',
    }
  } catch {
    return {
      ok: false,
      reason: 'network_error',
      message:
        'Unable to reach the form service right now. Please check your connection and try again.',
    }
  }
}

/** Validates a phone/mobile number containing 10 to 15 digits. */
export function isValidPhoneNumber(value: string): boolean {
  const digits = value.replace(/\D/g, '')
  return digits.length >= 10 && digits.length <= 15
}

/** Validates standard email syntax. */
export function isValidEmailAddress(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
}
