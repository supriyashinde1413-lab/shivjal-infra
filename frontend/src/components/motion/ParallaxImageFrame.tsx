import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useEffect, useRef } from 'react'
import { usePrefersReducedMotion } from '@/hooks'

gsap.registerPlugin(ScrollTrigger)

export interface ParallaxImageFrameProps {
  src: string
  alt: string
  ratio?: '16-10' | '4-3' | '3-4' | '21-9'
  captionLeft?: string
  captionRight?: string
  parallaxAmount?: number
  className?: string
}

/** Architectural image frame with GSAP clip-path mask reveal and subtle scroll parallax. */
export function ParallaxImageFrame({
  src,
  alt,
  ratio = '4-3',
  captionLeft,
  captionRight,
  parallaxAmount = 10,
  className = '',
}: ParallaxImageFrameProps) {
  const frameRef = useRef<HTMLDivElement>(null)
  const imgRef = useRef<HTMLImageElement>(null)
  const reducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    const frame = frameRef.current
    const img = imgRef.current
    if (!frame || !img || reducedMotion) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        frame,
        { clipPath: 'inset(8% 0% 8% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.05,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: frame,
            start: 'top 86%',
            once: true,
          },
        },
      )

      gsap.fromTo(
        img,
        { yPercent: -parallaxAmount * 0.5, scale: 1.1 },
        {
          yPercent: parallaxAmount * 0.5,
          scale: 1.06,
          ease: 'none',
          scrollTrigger: {
            trigger: frame,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6,
          },
        },
      )
    }, frameRef)

    return () => ctx.revert()
  }, [parallaxAmount, reducedMotion])

  const classes = ['si-frame', `si-frame--${ratio}`, className].filter(Boolean).join(' ')

  return (
    <div ref={frameRef} className={classes}>
      <img ref={imgRef} src={src} alt={alt} className="si-frame__img" loading="lazy" decoding="async" />
      {(captionLeft || captionRight) && (
        <div className="si-frame__overlay">
          <div className="si-frame__caption">
            <span>{captionLeft}</span>
            {captionRight && <span>{captionRight}</span>}
          </div>
        </div>
      )}
    </div>
  )
}
