import { Compass, Eye, Moon, Sun } from 'lucide-react'
import { lazy, Suspense, useState } from 'react'
import { ArchitecturalCard, Badge } from '@/components/ui'
import { usePrefersReducedMotion } from '@/hooks'
import type { MasterplanZoneId } from '@/three/models/MasterplanDiorama'
import type { MasterplanCameraPreset } from '@/three/scenes/ProjectMasterplanCanvas'
import { WebGLErrorBoundary } from '@/three/WebGLErrorBoundary'

const ProjectMasterplanCanvas = lazy(() => import('@/three/scenes/ProjectMasterplanCanvas'))

const ZONE_DESCRIPTIONS: Record<MasterplanZoneId, { title: string; detail: string }> = {
  tower: {
    title: 'Primary Tower Massing',
    detail:
      'Stepped vertical elevation with cantilevered floor slabs and warm interior glazing. Drag to orbit or inspect aerial proportions.',
  },
  pavilion: {
    title: 'Courtyard Pavilion Wing',
    detail:
      'Low-rise architectural pavilion framing the arrival plaza with recessed terraces and champagne-gold roof soffits.',
  },
  courtyard: {
    title: 'Reflecting Water Plaza',
    detail:
      'Central landscape and water-court zone designed to soften microclimate heat and anchor pedestrian arrival.',
  },
}

function supportsWebGL(): boolean {
  if (typeof window === 'undefined') return false
  try {
    const canvas = document.createElement('canvas')
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl')),
    )
  } catch {
    return false
  }
}

export interface MasterplanViewerProps {
  categoryFocus?: 'Residential' | 'Commercial' | 'Mixed-Use'
  isVerifiedProject?: boolean
}

/** Interactive 3D building massing and aerial masterplan viewport with camera & lighting toggles. */
export function MasterplanViewer({
  categoryFocus = 'Residential',
  isVerifiedProject = false,
}: MasterplanViewerProps) {
  const reducedMotion = usePrefersReducedMotion()
  const [cameraPreset, setCameraPreset] = useState<MasterplanCameraPreset>('perspective')
  const [lightingMode, setLightingMode] = useState<'dusk' | 'daylight'>('dusk')
  const [selectedZone, setSelectedZone] = useState<MasterplanZoneId>('tower')
  const [webglAvailable] = useState(() => supportsWebGL())

  return (
    <div className="si-masterplan">
      <div className="si-masterplan__controls">
        <div className="si-masterplan__group" role="group" aria-label="Camera View Presets">
          {(
            [
              { key: 'perspective', label: '3D Massing View' },
              { key: 'aerial', label: 'Aerial Masterplan' },
              { key: 'courtyard', label: 'Courtyard Angle' },
            ] as const
          ).map((preset) => (
            <button
              key={preset.key}
              type="button"
              aria-pressed={cameraPreset === preset.key}
              className={[
                'si-masterplan__btn',
                cameraPreset === preset.key ? 'si-masterplan__btn--active' : '',
              ]
                .filter(Boolean)
                .join(' ')}
              onClick={() => setCameraPreset(preset.key)}
            >
              <Eye size={14} aria-hidden="true" />
              <span>{preset.label}</span>
            </button>
          ))}
        </div>

        <div className="si-masterplan__group" role="group" aria-label="Lighting Mode">
          <button
            type="button"
            aria-pressed={lightingMode === 'dusk'}
            className={[
              'si-masterplan__btn',
              lightingMode === 'dusk' ? 'si-masterplan__btn--active' : '',
            ]
              .filter(Boolean)
              .join(' ')}
            onClick={() => setLightingMode('dusk')}
          >
            <Moon size={14} aria-hidden="true" />
            <span>Dusk</span>
          </button>
          <button
            type="button"
            aria-pressed={lightingMode === 'daylight'}
            className={[
              'si-masterplan__btn',
              lightingMode === 'daylight' ? 'si-masterplan__btn--active' : '',
            ]
              .filter(Boolean)
              .join(' ')}
            onClick={() => setLightingMode('daylight')}
          >
            <Sun size={14} aria-hidden="true" />
            <span>Daylight</span>
          </button>
        </div>
      </div>

      <div className="si-masterplan__grid">
        <div className="si-masterplan__canvas-box">
          {webglAvailable ? (
            <WebGLErrorBoundary
              fallback={
                <div className="si-frame__blueprint" style={{ minHeight: '420px' }}>
                  <Compass size={26} color="var(--color-champagne-gold)" />
                  <span className="si-frame__blueprint-label">3D Viewport Unavailable</span>
                  <span className="si-frame__blueprint-title">
                    Architectural Concept Masterplan Fallback
                  </span>
                </div>
              }
            >
              <Suspense
                fallback={
                  <div className="si-frame__blueprint" style={{ minHeight: '420px' }}>
                    <Compass size={24} color="var(--color-champagne-gold)" />
                    <span className="si-frame__blueprint-label">Loading 3D Masterplan…</span>
                  </div>
                }
              >
                <ProjectMasterplanCanvas
                  cameraPreset={cameraPreset}
                  lightingMode={lightingMode}
                  selectedZone={selectedZone}
                  onSelectZone={setSelectedZone}
                  categoryFocus={categoryFocus}
                  reducedMotion={reducedMotion}
                />
              </Suspense>
            </WebGLErrorBoundary>
          ) : (
            <div className="si-frame__blueprint" style={{ minHeight: '420px' }}>
              <Compass size={26} color="var(--color-champagne-gold)" />
              <span className="si-frame__blueprint-label">WebGL Not Detected</span>
              <span className="si-frame__blueprint-title">
                Architectural Masterplan Schematic View
              </span>
            </div>
          )}

          <span className="si-masterplan__hint">
            Drag to orbit · Scroll to zoom · Click zones in 3D
          </span>
        </div>

        <ArchitecturalCard interactive={false} className="si-masterplan__inspector">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', height: '100%' }}>
            <Badge tone="gold">
              {isVerifiedProject ? 'Project 3D Study' : '3D Concept Masterplan Study'}
            </Badge>

            <h3 className="font-display" style={{ fontSize: '1.6rem' }}>
              {ZONE_DESCRIPTIONS[selectedZone].title}
            </h3>

            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--ivory-muted)' }}>
              {ZONE_DESCRIPTIONS[selectedZone].detail}
            </p>

            <div className="si-masterplan__zone-list" role="group" aria-label="Select 3D Zone">
              {(['tower', 'pavilion', 'courtyard'] as const).map((zone) => (
                <button
                  key={zone}
                  type="button"
                  aria-pressed={selectedZone === zone}
                  className={[
                    'si-masterplan__zone-btn',
                    selectedZone === zone ? 'si-masterplan__zone-btn--active' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  onClick={() => setSelectedZone(zone)}
                >
                  {ZONE_DESCRIPTIONS[zone].title}
                </button>
              ))}
            </div>

            {!isVerifiedProject && (
              <p
                style={{
                  marginTop: 'auto',
                  fontSize: 'var(--text-xs)',
                  color: 'var(--color-soft-beige)',
                  borderTop: '1px solid var(--gold-hairline)',
                  paddingTop: '0.85rem',
                }}
              >
                Concept scale-model study demonstrating interactive 3D massing &amp; aerial camera
                controls. Official SHIVJAL INFRA project 3D models attach here once verified.
              </p>
            )}
          </div>
        </ArchitecturalCard>
      </div>
    </div>
  )
}
