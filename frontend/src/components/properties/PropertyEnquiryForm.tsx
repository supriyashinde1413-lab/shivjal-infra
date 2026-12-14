import { AlertCircle, CheckCircle2, Copy, Loader2, Send } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Badge, Button } from '@/components/ui'
import {
  OFFICIAL_CONTACT_INFO,
  type OfficialContactConfig,
  type PropertyListing,
} from '@/data'
import {
  isValidEmailAddress,
  isValidPhoneNumber,
  submitToFormService,
  type SubmissionResult,
} from '@/services'

export interface PropertyEnquiryFormProps {
  property: PropertyListing
  compact?: boolean
  onSuccessClose?: () => void
  contactConfig?: OfficialContactConfig
  fetchImpl?: typeof fetch
}

interface EnquiryFormState {
  fullName: string
  phone: string
  email: string
  interestType: string
  message: string
}

const INITIAL_FORM: EnquiryFormState = {
  fullName: '',
  phone: '',
  email: '',
  interestType: 'Private Site Visit & Briefing',
  message: '',
}

/** Validated property enquiry form wired to the configured backend / form service. */
export function PropertyEnquiryForm({
  property,
  compact = false,
  onSuccessClose,
  contactConfig = OFFICIAL_CONTACT_INFO,
  fetchImpl,
}: PropertyEnquiryFormProps) {
  const [form, setForm] = useState<EnquiryFormState>(INITIAL_FORM)
  const [error, setError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submissionResult, setSubmissionResult] = useState<SubmissionResult | null>(null)
  const [copiedSummary, setCopiedSummary] = useState(false)

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const trimmedName = form.fullName.trim()
    const trimmedPhone = form.phone.trim()
    const trimmedEmail = form.email.trim()

    if (trimmedName.length < 2) {
      setError('Please enter your full name.')
      return
    }

    if (!isValidPhoneNumber(trimmedPhone)) {
      setError('Please enter a valid 10–15 digit contact phone number.')
      return
    }

    if (trimmedEmail && !isValidEmailAddress(trimmedEmail)) {
      setError('Please enter a valid email address or leave it blank.')
      return
    }

    setError(null)
    setIsSubmitting(true)
    setSubmissionResult(null)
    setCopiedSummary(false)

    const result = await submitToFormService(
      contactConfig.contactFormEndpoint,
      {
        type: 'property_enquiry',
        propertyName: property.name,
        propertyCategory: property.category,
        fullName: trimmedName,
        phone: trimmedPhone,
        email: trimmedEmail,
        interestType: form.interestType,
        message: form.message.trim(),
        submittedAt: new Date().toISOString(),
      },
      fetchImpl,
    )

    setIsSubmitting(false)
    setSubmissionResult(result)
  }

  const handleCopySummary = async () => {
    const summaryText = [
      `SHIVJAL INFRA — Property Enquiry`,
      `Property: ${property.name} (${property.category})`,
      `Full Name: ${form.fullName.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Email: ${form.email.trim() || 'Not provided'}`,
      `Enquiry Type: ${form.interestType}`,
      `Message: ${form.message.trim() || 'None'}`,
    ].join('\n')

    try {
      await navigator.clipboard.writeText(summaryText)
      setCopiedSummary(true)
    } catch {
      setCopiedSummary(false)
    }
  }

  const handleReset = () => {
    setForm(INITIAL_FORM)
    setError(null)
    setSubmissionResult(null)
    setCopiedSummary(false)
  }

  if (submissionResult?.ok) {
    return (
      <div className="si-enquiry-success" role="status" aria-live="polite">
        <div className="si-enquiry-success__icon" aria-hidden="true">
          <CheckCircle2 size={24} color="var(--color-champagne-gold)" />
        </div>
        <Badge tone="gold">Enquiry Submitted</Badge>
        <h3 className="font-display si-enquiry-success__title">
          Thank you, {form.fullName.trim()}.
        </h3>
        <p className="si-enquiry-success__copy">{submissionResult.message}</p>

        <dl className="si-enquiry-success__summary">
          <div>
            <dt>Property</dt>
            <dd>
              {property.name} · {property.category}
            </dd>
          </div>
          <div>
            <dt>Contact</dt>
            <dd>
              {form.phone.trim()}
              {form.email.trim() ? ` · ${form.email.trim()}` : ''}
            </dd>
          </div>
        </dl>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '0.5rem' }}>
          <Button variant="outline" size="sm" onClick={handleReset}>
            Send Another Enquiry
          </Button>
          {onSuccessClose && (
            <Button variant="primary" size="sm" onClick={onSuccessClose}>
              Done
            </Button>
          )}
        </div>
      </div>
    )
  }

  return (
    <form
      className={['si-enquiry-form', compact ? 'si-enquiry-form--compact' : '']
        .filter(Boolean)
        .join(' ')}
      onSubmit={handleSubmit}
      noValidate
    >
      <div className="si-enquiry-form__context">
        <span>Selected Property</span>
        <strong>
          {property.name} ({property.category})
        </strong>
      </div>

      <div className="si-enquiry-form__grid">
        <label className="si-field">
          <span className="si-field__label">
            Full Name <abbr title="Required">*</abbr>
          </span>
          <input
            type="text"
            name="fullName"
            required
            autoComplete="name"
            placeholder="Your full name"
            className="si-field__input"
            value={form.fullName}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, fullName: e.target.value }))
              if (submissionResult) setSubmissionResult(null)
            }}
          />
        </label>

        <label className="si-field">
          <span className="si-field__label">
            Phone Number <abbr title="Required">*</abbr>
          </span>
          <input
            type="tel"
            name="phone"
            required
            autoComplete="tel"
            placeholder="+91 98XXX XXXXX"
            className="si-field__input"
            value={form.phone}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, phone: e.target.value }))
              if (submissionResult) setSubmissionResult(null)
            }}
          />
        </label>
      </div>

      <div className="si-enquiry-form__grid">
        <label className="si-field">
          <span className="si-field__label">Email Address</span>
          <input
            type="email"
            name="email"
            autoComplete="email"
            placeholder="name@example.com"
            className="si-field__input"
            value={form.email}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, email: e.target.value }))
              if (submissionResult) setSubmissionResult(null)
            }}
          />
        </label>

        <label className="si-field">
          <span className="si-field__label">Enquiry Type</span>
          <select
            name="interestType"
            className="si-field__input"
            value={form.interestType}
            onChange={(e) => setForm((prev) => ({ ...prev, interestType: e.target.value }))}
          >
            <option value="Private Site Visit & Briefing">Private Site Visit &amp; Briefing</option>
            <option value="Official Pricing & Availability">Official Pricing &amp; Availability</option>
            <option value="Floorplan & Specification Sheet">Floorplan &amp; Specification Sheet</option>
          </select>
        </label>
      </div>

      <label className="si-field">
        <span className="si-field__label">Notes or Preferred Specifications</span>
        <textarea
          name="message"
          rows={compact ? 3 : 4}
          placeholder="Share preferred unit size, timeline, or questions for our advisory team..."
          className="si-field__input si-field__textarea"
          value={form.message}
          onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
        />
      </label>

      {error && (
        <p className="si-enquiry-form__error" role="alert">
          {error}
        </p>
      )}

      {submissionResult && !submissionResult.ok && (
        <div className="si-contact-feedback-error" role="alert">
          <div className="si-contact-feedback-error__head">
            <AlertCircle size={17} aria-hidden="true" />
            <strong>
              {submissionResult.reason === 'unconfigured'
                ? 'Form Service Not Configured'
                : 'Submission Failed'}
            </strong>
          </div>
          <p>{submissionResult.message}</p>
          {submissionResult.reason === 'unconfigured' && (
            <div className="si-contact-feedback-error__actions">
              <button type="button" className="si-contact-copy-btn" onClick={handleCopySummary}>
                <Copy size={13} aria-hidden="true" />
                <span>{copiedSummary ? 'Copied Enquiry Summary' : 'Copy Enquiry Summary'}</span>
              </button>
            </div>
          )}
        </div>
      )}

      <div className="si-enquiry-form__footer">
        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={isSubmitting}
          icon={
            isSubmitting ? (
              <Loader2 size={16} className="si-spin" aria-hidden="true" />
            ) : (
              <Send size={15} aria-hidden="true" />
            )
          }
        >
          {isSubmitting ? 'Submitting Enquiry...' : 'Submit Property Enquiry'}
        </Button>
        {!property.isVerified && (
          <span className="si-enquiry-form__note">
            Placeholder slot — real submission activates once a live form endpoint is configured.
          </span>
        )}
      </div>
    </form>
  )
}
