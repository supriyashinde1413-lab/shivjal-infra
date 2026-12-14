import type { ServiceIconKey } from '@/data'

export interface ServiceElevationVisualProps {
  variant: ServiceIconKey
  label: string
}

/** Crisp architectural elevation & blueprint line artwork tailored to each service pillar. */
export function ServiceElevationVisual({ variant, label }: ServiceElevationVisualProps) {
  return (
    <div className="si-service-card__visual" role="img" aria-label={label}>
      <svg
        viewBox="0 0 320 140"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="si-service-card__svg"
        aria-hidden="true"
      >
        <defs>
          <pattern id={`grid-${variant}`} width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" stroke="#D4AF75" strokeOpacity="0.1" strokeWidth="0.7" />
          </pattern>
        </defs>
        <rect width="320" height="140" fill="#101B2D" />
        <rect width="320" height="140" fill={`url(#grid-${variant})`} />

        {variant === 'residential' && (
          <g>
            <line x1="28" y1="116" x2="292" y2="116" stroke="#D4AF75" strokeOpacity="0.5" />
            <rect x="64" y="54" width="110" height="62" stroke="#F8F5EF" strokeWidth="1.2" />
            <rect x="174" y="34" width="82" height="82" stroke="#D4AF75" strokeWidth="1.2" />
            <line x1="52" y1="54" x2="186" y2="54" stroke="#D4AF75" strokeWidth="1.4" />
            <line x1="166" y1="34" x2="268" y2="34" stroke="#D4AF75" strokeWidth="1.4" />
            <rect x="82" y="70" width="28" height="24" stroke="#F8F5EF" strokeOpacity="0.55" />
            <rect x="124" y="70" width="28" height="24" stroke="#F8F5EF" strokeOpacity="0.55" />
            <rect x="192" y="52" width="46" height="44" stroke="#D4AF75" strokeOpacity="0.6" />
          </g>
        )}

        {variant === 'commercial' && (
          <g>
            <line x1="28" y1="118" x2="292" y2="118" stroke="#D4AF75" strokeOpacity="0.5" />
            <rect x="92" y="22" width="64" height="96" stroke="#D4AF75" strokeWidth="1.3" />
            <rect x="156" y="42" width="72" height="76" stroke="#F8F5EF" strokeWidth="1.2" />
            <line x1="112" y1="22" x2="112" y2="118" stroke="#D4AF75" strokeOpacity="0.45" />
            <line x1="134" y1="22" x2="134" y2="118" stroke="#D4AF75" strokeOpacity="0.45" />
            <line x1="92" y1="52" x2="156" y2="52" stroke="#F8F5EF" strokeOpacity="0.4" />
            <line x1="92" y1="82" x2="156" y2="82" stroke="#F8F5EF" strokeOpacity="0.4" />
            <line x1="156" y1="74" x2="228" y2="74" stroke="#D4AF75" strokeOpacity="0.4" />
          </g>
        )}

        {variant === 'infrastructure' && (
          <g>
            <line x1="24" y1="114" x2="296" y2="114" stroke="#D4AF75" strokeOpacity="0.55" />
            <path d="M40 94 Q160 66 280 94" stroke="#D4AF75" strokeWidth="1.3" />
            <path d="M56 114 L56 64 L264 64 L264 114" stroke="#F8F5EF" strokeWidth="1.2" />
            <path
              d="M56 64 L96 114 L136 64 L176 114 L216 64 L264 114"
              stroke="#D4AF75"
              strokeOpacity="0.6"
            />
            <line x1="160" y1="30" x2="160" y2="114" stroke="#F8F5EF" strokeOpacity="0.4" strokeDasharray="3 3" />
          </g>
        )}

        {variant === 'advisory' && (
          <g>
            <circle cx="160" cy="70" r="44" stroke="#D4AF75" strokeOpacity="0.55" strokeWidth="1.1" />
            <circle cx="160" cy="70" r="24" stroke="#F8F5EF" strokeOpacity="0.45" strokeDasharray="3 3" />
            <line x1="96" y1="70" x2="224" y2="70" stroke="#D4AF75" strokeOpacity="0.45" />
            <line x1="160" y1="16" x2="160" y2="124" stroke="#D4AF75" strokeOpacity="0.45" />
            <polygon points="160,36 168,70 160,104 152,70" stroke="#D4AF75" strokeWidth="1.2" fill="#D4AF75" fillOpacity="0.14" />
          </g>
        )}
      </svg>
    </div>
  )
}
