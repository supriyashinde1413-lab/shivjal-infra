import {
  ChevronLeft,
  ChevronRight,
  Compass,
  Film,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useRef, useState, type TouchEvent } from 'react'
import { Badge } from '@/components/ui'
import type { GalleryMediaItem } from '@/data'
import { usePrefersReducedMotion } from '@/hooks'

export interface GalleryLightboxProps {
  items: readonly GalleryMediaItem[]
  activeIndex: number | null
  onClose: () => void
  onSelectIndex: (index: number) => void
}

/** Cinematic full-screen lightbox supporting full-size images, zoom, video playback, keyboard, and touch swipe. */
export function GalleryLightbox({
  items,
  activeIndex,
  onClose,
  onSelectIndex,
}: GalleryLightboxProps) {
  const reducedMotion = usePrefersReducedMotion()
  const [zoomedItemId, setZoomedItemId] = useState<string | null>(null)
  const touchStartX = useRef<number | null>(null)

  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < items.length
  const currentItem = isOpen ? items[activeIndex] : null
  const total = items.length
  const zoomed = currentItem ? zoomedItemId === currentItem.id : false

  const handleClose = () => {
    setZoomedItemId(null)
    onClose()
  }

  const goPrev = () => {
    if (!isOpen || total <= 1) return
    setZoomedItemId(null)
    onSelectIndex((activeIndex - 1 + total) % total)
  }

  const goNext = () => {
    if (!isOpen || total <= 1) return
    setZoomedItemId(null)
    onSelectIndex((activeIndex + 1) % total)
  }

  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setZoomedItemId(null)
        onClose()
      } else if (event.key === 'ArrowLeft') {
        if (total > 1) {
          setZoomedItemId(null)
          onSelectIndex((activeIndex - 1 + total) % total)
        }
      } else if (event.key === 'ArrowRight') {
        if (total > 1) {
          setZoomedItemId(null)
          onSelectIndex((activeIndex + 1) % total)
        }
      }
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, activeIndex, total, onClose, onSelectIndex])

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.touches[0]?.clientX ?? null
  }

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || total <= 1) return
    const endX = event.changedTouches[0]?.clientX ?? touchStartX.current
    const delta = endX - touchStartX.current
    touchStartX.current = null
    if (Math.abs(delta) < 48) return
    if (delta > 0) {
      goPrev()
    } else {
      goNext()
    }
  }

  return (
    <AnimatePresence>
      {isOpen && currentItem && (
        <motion.div
          className="si-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`Gallery Lightbox: ${currentItem.title}`}
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0.01 : 0.25 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              handleClose()
            }
          }}
        >
          {/* Top Bar */}
          <div className="si-lightbox__topbar">
            <div className="si-lightbox__meta">
              <Badge tone="gold">{currentItem.category}</Badge>
              <span className="si-lightbox__source">{currentItem.sourceLabel}</span>
              <span className="si-lightbox__counter tabular-nums">
                {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
              </span>
            </div>

            <div className="si-lightbox__tools">
              {currentItem.kind === 'image' && (
                <button
                  type="button"
                  className="si-lightbox__tool-btn"
                  aria-label={zoomed ? 'Reset image zoom' : 'Zoom into full-size image'}
                  aria-pressed={zoomed}
                  onClick={() =>
                    setZoomedItemId((prev) => (prev === currentItem.id ? null : currentItem.id))
                  }
                >
                  {zoomed ? <ZoomOut size={17} /> : <ZoomIn size={17} />}
                  <span>{zoomed ? 'Fit' : 'Zoom'}</span>
                </button>
              )}

              <button
                type="button"
                className="si-lightbox__close-btn"
                aria-label="Close gallery lightbox"
                onClick={handleClose}
              >
                <X size={20} />
              </button>
            </div>
          </div>

          {/* Main Stage */}
          <div
            className="si-lightbox__stage"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            {total > 1 && (
              <button
                type="button"
                className="si-lightbox__nav si-lightbox__nav--prev"
                aria-label="Previous gallery item"
                onClick={goPrev}
              >
                <ChevronLeft size={22} />
              </button>
            )}

            <div className="si-lightbox__viewport">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentItem.id}
                  className="si-lightbox__frame"
                  initial={reducedMotion ? false : { opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
                  transition={{ duration: reducedMotion ? 0.01 : 0.32, ease: [0.22, 1, 0.36, 1] }}
                >
                  {currentItem.kind === 'video' && currentItem.videoSrc ? (
                    <video
                      key={currentItem.videoSrc}
                      src={currentItem.videoSrc}
                      poster={currentItem.posterSrc}
                      controls
                      autoPlay
                      playsInline
                      className="si-lightbox__video"
                    />
                  ) : currentItem.fullSrc || currentItem.thumbSrc || currentItem.posterSrc ? (
                    <div
                      className={['si-lightbox__img-wrap', zoomed ? 'si-lightbox__img-wrap--zoomed' : '']
                        .filter(Boolean)
                        .join(' ')}
                      onClick={() =>
                        setZoomedItemId((prev) => (prev === currentItem.id ? null : currentItem.id))
                      }
                    >
                      <img
                        src={currentItem.fullSrc ?? currentItem.thumbSrc ?? currentItem.posterSrc}
                        alt={currentItem.alt}
                        className="si-lightbox__img"
                      />
                    </div>
                  ) : (
                    <div className="si-lightbox__placeholder">
                      {currentItem.category === 'Project Videos' ? (
                        <Film size={36} color="var(--color-champagne-gold)" aria-hidden="true" />
                      ) : (
                        <Compass size={36} color="var(--color-champagne-gold)" aria-hidden="true" />
                      )}
                      <Badge tone="gold">{currentItem.sourceLabel}</Badge>
                      <h3 className="font-display si-lightbox__placeholder-title">
                        {currentItem.title}
                      </h3>
                      <p className="si-lightbox__placeholder-copy">{currentItem.caption}</p>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {total > 1 && (
              <button
                type="button"
                className="si-lightbox__nav si-lightbox__nav--next"
                aria-label="Next gallery item"
                onClick={goNext}
              >
                <ChevronRight size={22} />
              </button>
            )}
          </div>

          {/* Caption & Quick Strip */}
          <div className="si-lightbox__footer">
            <div className="si-lightbox__caption">
              <h2 className="font-display si-lightbox__title">{currentItem.title}</h2>
              <p className="si-lightbox__desc">
                {currentItem.caption}
                {currentItem.resolutionLabel ? ` · ${currentItem.resolutionLabel}` : ''}
              </p>
            </div>

            {total > 1 && (
              <div className="si-lightbox__dots" role="tablist" aria-label="Select Gallery Slide">
                {items.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeIndex}
                    aria-label={`View slide ${idx + 1}: ${item.title}`}
                    className={[
                      'si-lightbox__dot',
                      idx === activeIndex ? 'si-lightbox__dot--active' : '',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                    onClick={() => {
                      setZoomedItemId(null)
                      onSelectIndex(idx)
                    }}
                  />
                ))}
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
