import { useEffect, useState, useSyncExternalStore, type RefObject } from 'react'

function subscribeVisibility(callback: () => void) {
  document.addEventListener('visibilitychange', callback)
  return () => document.removeEventListener('visibilitychange', callback)
}

function getVisibilitySnapshot() {
  return document.visibilityState !== 'hidden'
}

function getVisibilityServerSnapshot() {
  return true
}

/** Tracks whether the browser tab is currently active so background 3D loops can pause. */
export function useDocumentVisible(): boolean {
  return useSyncExternalStore(
    subscribeVisibility,
    getVisibilitySnapshot,
    getVisibilityServerSnapshot,
  )
}

/** Tracks whether an element is near or inside the viewport using IntersectionObserver. */
export function useInViewport(
  ref: RefObject<HTMLElement | null>,
  rootMargin = '140px',
): boolean {
  const [inView, setInView] = useState(true)

  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (entry) {
          setInView(entry.isIntersecting)
        }
      },
      { rootMargin },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [ref, rootMargin])

  return inView
}
