import { AlertCircle, CheckCircle2, Copy, Loader2, Send } from 'lucide-react'
import { useMemo, useState, type FormEvent } from 'react'
import { Badge, Button } from '@/components/ui'
import {
  ALL_DISPLAY_PROJECTS,
  ALL_DISPLAY_PROPERTIES,
  ENQUIRY_INTEREST_OPTIONS,
  OFFICIAL_CONTACT_INFO,
  type OfficialContactConfig,
} from '@/data'
import {
  isValidEmailAddress,
  isValidPhoneNumber,
  submitToFormService,
  type SubmissionResult,
} from '@/services'

export interface SmartEnquiryFormProps {
  initialProject?: string
  contactConfig?: OfficialContactConfig
  fetchImpl?: typeof fetch
}

interface SmartEnquiryFields {
  fullName: string
  mobileNumber: string
  emailAddress: string
  interestedIn: string
  preferredProject: string
  message: string
}

type FieldErrors = Partial<Record<keyof SmartEnquiryFields, string>>

function buildProjectOptions(): string[] {
  const names = [
    ...ALL_DISPLAY_PROJECTS.map((p) => p.name),
    ...ALL_DISPLAY_PROPERTIES.map((p) => p.name),
  ]
  return ['General / Open to Recommendations', ...Array.from(new Set(names))]
}

/** Validated 6-field Smart Enquiry Form wired to configured backend / form service. */
export function SmartEnquiryForm({
  initialProject = '',
  contactConfig = OFFICIAL_CONTACT_INFO,
  fetchImpl,
}: SmartEnquiryFormProps) {
  const projectOptions = useMemo(() => {
    const base = buildProjectOptions()
    if (initialProject && !base.includes(initialProject)) {
      return [initialProject, ...base]
    }
    return base
  }, [initialProject])

  const [fields, setFields] = useState<SmartEnquiryFields>({
    fullName: '',
    mobileNumber: '',
    emailAddress: '',
    interestedIn: ENQUIRY_INTEREST_OPTIONS[0],
    preferredProject:
      initialProject && projectOptions.includes(initialProject)
        ? initialProject
        : projectOptions[0],
    message: '',
  })

  const [errors, setErrors] = useState<FieldErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submissionResult, setSubmissionResult] = useState<SubmissionResult | null>(null)
  const [copiedSummary, setCopiedSummary] = useState(false)

  const validate = (next: SmartEnquiryFields): FieldErrors => {
    const nextErrors: FieldErrors = {}
    if (next.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).'
    }
    if (!isValidPhoneNumber(next.mobileNumber)) {
      nextErrors.mobileNumber = 'Please enter a valid 10–15 digit mobile number.'
    }
    if (!isValidEmailAddress(next.emailAddress)) {
      nextErrors.emailAddress = 'Please enter a valid email address.'
    }
    if (!next.interestedIn) {
      nextErrors.interestedIn = 'Please select what you are interested in.'
    }
    if (next.message.trim().length < 10) {
      nextErrors.message = 'Please enter a brief message (at least 10 characters).'
    }
    return nextErrors
  }

  const updateField = <K extends keyof SmartEnquiryFields>(
    key: K,
    value: SmartEnquiryFields[K],
  ) => {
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
      contactConfig.contactFormEndpoint,
      {
        type: 'smart_enquiry',
        fullName: fields.fullName.trim(),
        mobileNumber: fields.mobileNumber.trim(),
        emailAddress: fields.emailAddress.trim(),
        interestedIn: fields.interestedIn,
        preferredProject: fields.preferredProject,
        message: fields.message.trim(),
        submittedAt: new Date().toISOString(),
      },
      fetchImpl,
    )

    setIsSubmitting(false)
    setSubmissionResult(result)
  }

  const handleCopySummary = async () => {
    const summaryText = [
      `SHIVJAL INFRA — Smart Enquiry`,
      `Full Name: ${fields.fullName.trim()}`,
      `Mobile Number: ${fields.mobileNumber.trim()}`,
      `Email Address: ${fields.emailAddress.trim()}`,
      `Interested In: ${fields.interestedIn}`,
      `Preferred Project: ${fields.preferredProject}`,
      `Message: ${fields.message.trim()}`,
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
      fullName: '',
      mobileNumber: '',
      emailAddress: '',
      interestedIn: ENQUIRY_INTEREST_OPTIONS[0],
      preferredProject: projectOptions[0],
      message: '',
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
        <Badge tone="gold">Enquiry Submitted</Badge>
        <h3 className="font-display si-contact-status__title">
          Thank you, {fields.fullName.trim()}.
        </h3>
        <p className="si-contact-status__copy">{submissionResult.message}</p>
        <Button variant="outline" size="sm" onClick={handleReset}>
          Send Another Enquiry
        </Button>
      </div>
    )
  }

  return (
    <form className="si-contact-form" onSubmit={handleSubmit} noValidate>
      <div className="si-contact-form__grid">
        <label className="si-contact-field">
          <span className="si-contact-field__label">
            Full Name <abbr title="Required">*</abbr>
          </span>
          <input
            type="text"
            name="fullName"
            required
            autoComplete="name"
            placeholder="Your full name"
            aria-invalid={Boolean(errors.fullName)}
            className={['si-contact-field__input', errors.fullName ? 'si-contact-field__input--error' : '']
              .filter(Boolean)
              .join(' ')}
            value={fields.fullName}
            onChange={(e) => updateField('fullName', e.target.value)}
          />
          {errors.fullName && (
            <span className="si-contact-field__error" role="alert">
              {errors.fullName}
            </span>
          )}
        </label>

        <label className="si-contact-field">
          <span className="si-contact-field__label">
            Mobile Number <abbr title="Required">*</abbr>
          </span>
          <input
            type="tel"
            name="mobileNumber"
            required
            autoComplete="tel"
            placeholder="+91 98XXX XXXXX"
            aria-invalid={Boolean(errors.mobileNumber)}
            className={[
              'si-contact-field__input',
              errors.mobileNumber ? 'si-contact-field__input--error' : '',
            ]
              .filter(Boolean)
              .join(' ')}
            value={fields.mobileNumber}
            onChange={(e) => updateField('mobileNumber', e.target.value)}
          />
          {errors.mobileNumber && (
            <span className="si-contact-field__error" role="alert">
              {errors.mobileNumber}
            </span>
          )}
        </label>
      </div>

      <div className="si-contact-form__grid">
        <label className="si-contact-field">
          <span className="si-contact-field__label">
            Email Address <abbr title="Required">*</abbr>
          </span>
          <input
            type="email"
            name="emailAddress"
            required
            autoComplete="email"
            placeholder="name@example.com"
            aria-invalid={Boolean(errors.emailAddress)}
            className={[
              'si-contact-field__input',
              errors.emailAddress ? 'si-contact-field__input--error' : '',
            ]
              .filter(Boolean)
              .join(' ')}
            value={fields.emailAddress}
            onChange={(e) => updateField('emailAddress', e.target.value)}
          />
          {errors.emailAddress && (
            <span className="si-contact-field__error" role="alert">
              {errors.emailAddress}
            </span>
          )}
        </label>

        <label className="si-contact-field">
          <span className="si-contact-field__label">
            Interested In <abbr title="Required">*</abbr>
          </span>
          <select
            name="interestedIn"
            required
            aria-invalid={Boolean(errors.interestedIn)}
            className="si-contact-field__input"
            value={fields.interestedIn}
            onChange={(e) => updateField('interestedIn', e.target.value)}
          >
            {ENQUIRY_INTEREST_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.interestedIn && (
            <span className="si-contact-field__error" role="alert">
              {errors.interestedIn}
            </span>
          )}
        </label>
      </div>

      <label className="si-contact-field">
        <span className="si-contact-field__label">Preferred Project</span>
        <select
          name="preferredProject"
          className="si-contact-field__input"
          value={fields.preferredProject}
          onChange={(e) => updateField('preferredProject', e.target.value)}
        >
          {projectOptions.map((projectName) => (
            <option key={projectName} value={projectName}>
              {projectName}
            </option>
          ))}
        </select>
      </label>

      <label className="si-contact-field">
        <span className="si-contact-field__label">
          Message <abbr title="Required">*</abbr>
        </span>
        <textarea
          name="message"
          rows={4}
          required
          placeholder="Tell us about your requirements, preferred configuration, or questions..."
          aria-invalid={Boolean(errors.message)}
          className={[
            'si-contact-field__input si-contact-field__textarea',
            errors.message ? 'si-contact-field__input--error' : '',
          ]
            .filter(Boolean)
            .join(' ')}
          value={fields.message}
          onChange={(e) => updateField('message', e.target.value)}
        />
        {errors.message && (
          <span className="si-contact-field__error" role="alert">
            {errors.message}
          </span>
        )}
      </label>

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
              {contactConfig.email && (
                <a
                  href={`mailto:${contactConfig.email}?subject=${encodeURIComponent(`Enquiry: ${fields.preferredProject}`)}`}
                  className="si-contact-copy-btn"
                >
                  Open Email Client
                </a>
              )}
            </div>
          )}
        </div>
      )}

      <div className="si-contact-form__footer">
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
          {isSubmitting ? 'Submitting Enquiry...' : 'Submit Enquiry'}
        </Button>
        <span className="si-contact-form__required-note">* Required fields</span>
      </div>
    </form>
  )
}
