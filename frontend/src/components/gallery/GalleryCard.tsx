import { Expand, Play } from 'lucide-react'
import { motion } from 'framer-motion'
import { Badge } from '@/components/ui'
import type { GalleryMediaItem } from '@/data'
import { usePrefersReducedMotion } from '@/hooks'

export interface GalleryCardProps {
  item: GalleryMediaItem
  index: number
  onOpen: (item: GalleryMediaItem) => void
}

/** Luxury architectural gallery card with hover zoom, glassmorphism caption overlay, and video play indicator. */
export function GalleryCard({ item, index, onOpen }: GalleryCardProps) {
  const reducedMotion = usePrefersReducedMotion()
  const previewSrc = item.thumbSrc ?? item.posterSrc ?? item.fullSrc
  const isVideo = item.kind === 'video'

  return (
    <motion.article
      layout={!reducedMotion}
      initial={reducedMotion ? false : { opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
      transition={{
        duration: reducedMotion ? 0.01 : 0.42,
        delay: reducedMotion ? 0 : Math.min(index * 0.055, 0.3),
        ease: [0.22, 1, 0.36, 1],
      }}
      className="si-gallery-grid-item"
    >
      <button
        type="button"
        className="si-gallery-tile"
        onClick={() => onOpen(item)}
        aria-label={`Open ${item.title} (${item.category}) in lightbox`}
      >
        <div className="si-gallery-tile__media si-gallery-tile__media--uniform">
          {previewSrc && (
            <>
              <motion.img
                src={previewSrc}
                alt={item.alt}
                loading="lazy"
                decoding="async"
                className="si-gallery-tile__img"
                initial={reducedMotion ? false : { scale: 1.05, opacity: 0.88 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: reducedMotion ? 0.01 : 0.7, ease: [0.22, 1, 0.36, 1] }}
              />
              <div className="si-gallery-tile__scrim" aria-hidden="true" />
            </>
          )}

          {isVideo && (
            <span className="si-gallery-tile__center-play" aria-hidden="true">
              <Play size={26} fill="currentColor" />
            </span>
          )}

          <div className="si-gallery-tile__top-row">
            <Badge tone="navy" className="si-gallery-tile__badge">
              {item.category}
            </Badge>
            <span className="si-gallery-tile__action-icon" aria-hidden="true">
              {isVideo ? <Play size={15} /> : <Expand size={15} />}
            </span>
          </div>

          <div className="si-gallery-tile__caption si-gallery-tile__caption--glass">
            <span className="si-gallery-tile__source">{item.sourceLabel}</span>
            <h2 className="font-display si-gallery-tile__title">{item.title}</h2>
            <p className="si-gallery-tile__desc">{item.caption}</p>
          </div>
        </div>
      </button>
    </motion.article>
  )
}
