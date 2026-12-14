import { AlertCircle, Calendar, CheckCircle2, Copy, Loader2 } from 'lucide-react'
import { useMemo, useState, type FormEvent } from 'react'
import { Badge, Button } from '@/components/ui'
import {
  ALL_DISPLAY_PROJECTS,
  ALL_DISPLAY_PROPERTIES,
  OFFICIAL_CONTACT_INFO,
  type OfficialContactConfig,
} from '@/data'
import { isValidPhoneNumber, submitToFormService, type SubmissionResult } from '@/services'

export interface SiteVisitBookingFormProps {
  contactConfig?: OfficialContactConfig
  fetchImpl?: typeof fetch
}

interface SiteVisitFields {
  name: string
  phoneNumber: string
  interestedProject: string
  preferredVisitDate: string
  additionalMessage: string
}

type SiteVisitErrors = Partial<Record<keyof SiteVisitFields, string>>

function getTodayIsoDate(): string {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

/** Validated Site Visit Request form wired to configured backend / form service. */
export function SiteVisitBookingForm({
  contactConfig = OFFICIAL_CONTACT_INFO,
  fetchImpl,
}: SiteVisitBookingFormProps) {
  const todayIso = useMemo(() => getTodayIsoDate(), [])
  const projectChoices = useMemo(() => {
    const list = [
      ...ALL_DISPLAY_PROJECTS.map((p) => p.name),
      ...ALL_DISPLAY_PROPERTIES.map((p) => p.name),
    ]
    return ['Office Consultation / General Tour', ...Array.from(new Set(list))]
  }, [])

  const [fields, setFields] = useState<SiteVisitFields>({
    name: '',
    phoneNumber: '',
    interestedProject: projectChoices[0],
    preferredVisitDate: '',
    additionalMessage: '',
  })

  const [errors, setErrors] = useState<SiteVisitErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submissionResult, setSubmissionResult] = useState<SubmissionResult | null>(null)
  const [copiedSummary, setCopiedSummary] = useState(false)

  const validate = (next: SiteVisitFields): SiteVisitErrors => {
    const nextErrors: SiteVisitErrors = {}
    if (next.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name.'
    }
    if (!isValidPhoneNumber(next.phoneNumber)) {
      nextErrors.phoneNumber = 'Please enter a valid 10–15 digit phone number.'
    }
    if (!next.interestedProject) {
      nextErrors.interestedProject = 'Please select an interested project.'
    }
    if (!next.preferredVisitDate) {
      nextErrors.preferredVisitDate = 'Please select a preferred visit date.'
    } else if (next.preferredVisitDate < todayIso) {
      nextErrors.preferredVisitDate = 'Please choose today or a future date.'
    }
    return nextErrors
  }

  const updateField = <K extends keyof SiteVisitFields>(key: K, value: SiteVisitFields[K]) => {
    setFields((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => {
      if (!prev[key]) return prev
      const copy = { ...prev }
      delete copy[key]
      return copy
    })
    if (submissionResult) {
      setSubmissionResult(null)
    }
    if (copiedSummary) {
      setCopiedSummary(false)
    }
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const validationErrors = validate(fields)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      setSubmissionResult(null)
      return
    }

    setErrors({})
    setIsSubmitting(true)
    setSubmissionResult(null)

    const result = await submitToFormService(
      contactConfig.siteVisitEndpoint,
      {
        type: 'site_visit_request',
        name: fields.name.trim(),
        phoneNumber: fields.phoneNumber.trim(),
        interestedProject: fields.interestedProject,
        preferredVisitDate: fields.preferredVisitDate,
        additionalMessage: fields.additionalMessage.trim(),
        submittedAt: new Date().toISOString(),
      },
      fetchImpl,
    )

    setIsSubmitting(false)
    setSubmissionResult(result)
  }

  const handleCopySummary = async () => {
    const summaryText = [
      `SHIVJAL INFRA — Site Visit Request`,
      `Name: ${fields.name.trim()}`,
      `Phone Number: ${fields.phoneNumber.trim()}`,
      `Interested Project: ${fields.interestedProject}`,
      `Preferred Visit Date: ${fields.preferredVisitDate}`,
      `Additional Message: ${fields.additionalMessage.trim() || 'None'}`,
    ].join('\n')

    try {
      await navigator.clipboard.writeText(summaryText)
      setCopiedSummary(true)
    } catch {
      setCopiedSummary(false)
    }
  }

  const handleReset = () => {
    setFields({
      name: '',
      phoneNumber: '',
      interestedProject: projectChoices[0],
      preferredVisitDate: '',
      additionalMessage: '',
    })
    setErrors({})
    setSubmissionResult(null)
    setCopiedSummary(false)
  }

  if (submissionResult?.ok) {
    return (
      <div className="si-contact-status si-contact-status--success" role="status" aria-live="polite">
        <div className="si-contact-status__icon" aria-hidden="true">
          <CheckCircle2 size={24} color="var(--color-champagne-gold)" />
        </div>
        <Badge tone="gold">Site Visit Requested</Badge>
        <h3 className="font-display si-contact-status__title">
          Request received for {fields.preferredVisitDate}.
        </h3>
        <p className="si-contact-status__copy">{submissionResult.message}</p>
        <Button variant="outline" size="sm" onClick={handleReset}>
          Book Another Visit
        </Button>
      </div>
    )
  }

  return (
    <form className="si-contact-form" onSubmit={handleSubmit} noValidate>
      <div className="si-contact-form__grid">
        <label className="si-contact-field">
          <span className="si-contact-field__label">
            Name <abbr title="Required">*</abbr>
          </span>
          <input
            type="text"
            name="visitName"
            required
            autoComplete="name"
            placeholder="Your full name"
            aria-invalid={Boolean(errors.name)}
            className={['si-contact-field__input', errors.name ? 'si-contact-field__input--error' : '']
              .filter(Boolean)
              .join(' ')}
            value={fields.name}
            onChange={(e) => updateField('name', e.target.value)}
          />
          {errors.name && (
            <span className="si-contact-field__error" role="alert">
              {errors.name}
            </span>
          )}
        </label>

        <label className="si-contact-field">
          <span className="si-contact-field__label">
            Phone Number <abbr title="Required">*</abbr>
          </span>
          <input
            type="tel"
            name="visitPhone"
            required
            autoComplete="tel"
            placeholder="+91 98XXX XXXXX"
            aria-invalid={Boolean(errors.phoneNumber)}
            className={[
              'si-contact-field__input',
              errors.phoneNumber ? 'si-contact-field__input--error' : '',
            ]
              .filter(Boolean)
              .join(' ')}
            value={fields.phoneNumber}
            onChange={(e) => updateField('phoneNumber', e.target.value)}
          />
          {errors.phoneNumber && (
            <span className="si-contact-field__error" role="alert">
              {errors.phoneNumber}
            </span>
          )}
        </label>
      </div>

      <div className="si-contact-form__grid">
        <label className="si-contact-field">
          <span className="si-contact-field__label">
            Interested Project <abbr title="Required">*</abbr>
          </span>
          <select
            name="visitProject"
            required
            className="si-contact-field__input"
            value={fields.interestedProject}
            onChange={(e) => updateField('interestedProject', e.target.value)}
          >
            {projectChoices.map((choice) => (
              <option key={choice} value={choice}>
                {choice}
              </option>
            ))}
          </select>
        </label>

        <label className="si-contact-field">
          <span className="si-contact-field__label">
            Preferred Visit Date <abbr title="Required">*</abbr>
          </span>
          <input
            type="date"
            name="preferredVisitDate"
            required
            min={todayIso}
            aria-invalid={Boolean(errors.preferredVisitDate)}
            className={[
              'si-contact-field__input',
              errors.preferredVisitDate ? 'si-contact-field__input--error' : '',
            ]
              .filter(Boolean)
              .join(' ')}
            value={fields.preferredVisitDate}
            onChange={(e) => updateField('preferredVisitDate', e.target.value)}
          />
          {errors.preferredVisitDate && (
            <span className="si-contact-field__error" role="alert">
              {errors.preferredVisitDate}
            </span>
          )}
        </label>
      </div>

      <label className="si-contact-field">
        <span className="si-contact-field__label">Additional Message</span>
        <textarea
          name="visitMessage"
          rows={3}
          placeholder="Preferred time window, number of visitors, or specific questions..."
          className="si-contact-field__input si-contact-field__textarea"
          value={fields.additionalMessage}
          onChange={(e) => updateField('additionalMessage', e.target.value)}
        />
      </label>

      {submissionResult && !submissionResult.ok && (
        <div className="si-contact-feedback-error" role="alert">
          <div className="si-contact-feedback-error__head">
            <AlertCircle size={17} aria-hidden="true" />
            <strong>
              {submissionResult.reason === 'unconfigured'
                ? 'Site Visit Endpoint Not Configured'
                : 'Booking Failed'}
            </strong>
          </div>
          <p>{submissionResult.message}</p>
          {submissionResult.reason === 'unconfigured' && (
            <div className="si-contact-feedback-error__actions">
              <button type="button" className="si-contact-copy-btn" onClick={handleCopySummary}>
                <Copy size={13} aria-hidden="true" />
                <span>{copiedSummary ? 'Copied Request Summary' : 'Copy Visit Request'}</span>
              </button>
            </div>
          )}
        </div>
      )}

      <div className="si-contact-form__footer">
        <Button
          type="submit"
          variant="navy"
          size="lg"
          disabled={isSubmitting}
          icon={
            isSubmitting ? (
              <Loader2 size={16} className="si-spin" aria-hidden="true" />
            ) : (
              <Calendar size={15} aria-hidden="true" />
            )
          }
        >
          {isSubmitting ? 'Submitting Request...' : 'Request Site Visit'}
        </Button>
        <span className="si-contact-form__required-note">* Required fields</span>
      </div>
    </form>
  )
}
