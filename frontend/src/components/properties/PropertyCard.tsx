import { Layers, MapPin, Maximize2 } from 'lucide-react'
import { InteractiveTiltCard } from '@/components/motion'
import { ArchitecturalCard, ArchitecturalFrame, Badge, Button, LinkButton } from '@/components/ui'
import type { PropertyListing } from '@/data'

export interface PropertyCardProps {
  property: PropertyListing
  onEnquire: (property: PropertyListing) => void
}

/** Premium property discovery card displaying verified or clearly marked placeholder property data. */
export function PropertyCard({ property, onEnquire }: PropertyCardProps) {
  const availabilityTone =
    property.verifiedAvailability === 'Available'
      ? 'gold'
      : property.verifiedAvailability === 'Limited Availability'
        ? 'navy'
        : 'ivory'

  return (
    <InteractiveTiltCard className="si-tilt-card-wrap">
      <ArchitecturalCard flush interactive={false} className="si-property-card">
        <div className="si-property-card__media">
          <ArchitecturalFrame
            src={property.image}
            alt={property.imageAlt}
            ratio="4-3"
            zoomOnHover
            captionLeft={property.isVerified ? property.category : 'Sample Placeholder'}
            captionRight={property.isVerified ? property.verifiedLocation ?? undefined : 'Concept Visual'}
            placeholderLabel={property.placeholderLabel}
            placeholderTitle={property.placeholderTitle}
          />
          {!property.isVerified && (
            <span className="si-property-card__sample-ribbon">Sample Placeholder</span>
          )}
        </div>

        <div className="si-card__body si-property-card__body">
          <div className="si-project-card__meta">
            <Badge tone="navy">{property.category}</Badge>
            <Badge tone={availabilityTone}>{property.availabilityDisplay}</Badge>
          </div>

          <h2 className="font-display si-property-card__title">{property.name}</h2>

          <p className="si-property-card__location">
            <MapPin size={14} color="#8A6C3A" aria-hidden="true" />
            <span>{property.locationDisplay}</span>
          </p>

          <p className="si-portfolio-card__desc">{property.shortDescription}</p>

          <dl className="si-property-card__facts">
            <div className="si-property-card__fact">
              <dt>
                <Layers size={13} aria-hidden="true" />
                <span>Price</span>
              </dt>
              <dd>{property.priceDisplay}</dd>
            </div>
            <div className="si-property-card__fact">
              <dt>
                <Maximize2 size={13} aria-hidden="true" />
                <span>Size &amp; Specs</span>
              </dt>
              <dd>{property.sizeAndSpecsSummary}</dd>
            </div>
          </dl>

          <div className="si-property-card__actions">
            <LinkButton
              to={`/properties/${property.slug}`}
              variant="navy"
              size="sm"
              showArrow
              className="si-property-card__btn"
            >
              View Details
            </LinkButton>
            <Button
              variant="primary"
              size="sm"
              onClick={() => onEnquire(property)}
              className="si-property-card__btn"
            >
              Enquire Now
            </Button>
          </div>
        </div>
      </ArchitecturalCard>
    </InteractiveTiltCard>
  )
}
