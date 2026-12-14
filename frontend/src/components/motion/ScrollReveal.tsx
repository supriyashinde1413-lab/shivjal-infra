import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useEffect, useRef, type ReactNode } from 'react'
import { usePrefersReducedMotion } from '@/hooks'

gsap.registerPlugin(ScrollTrigger)

export interface ScrollRevealProps {
  children: ReactNode
  delay?: number
  y?: number
  duration?: number
  staggerSelector?: string
  className?: string
}

/** GSAP ScrollTrigger reveal for editorial headings, copy blocks, and staggered card groups. */
export function ScrollReveal({
  children,
  delay = 0,
  y = 28,
  duration = 0.85,
  staggerSelector,
  className = '',
}: ScrollRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const reducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    const el = containerRef.current
    if (!el || reducedMotion) return

    const ctx = gsap.context(() => {
      const targets = staggerSelector ? el.querySelectorAll(staggerSelector) : el
      gsap.from(targets, {
        y,
        opacity: 0,
        duration,
        delay,
        stagger: staggerSelector ? 0.11 : 0,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 94%',
          once: true,
        },
      })
    }, containerRef)

    const rafId = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh()
    })

    return () => {
      window.cancelAnimationFrame(rafId)
      ctx.revert()
    }
  }, [delay, duration, reducedMotion, staggerSelector, y])

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  )
}
