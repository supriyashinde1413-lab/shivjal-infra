import { useSyncExternalStore } from 'react'

function subscribe(callback: () => void) {
  window.addEventListener('scroll', callback, { passive: true })
  return () => window.removeEventListener('scroll', callback)
}

function getSnapshot() {
  return window.scrollY > 36
}

function getServerSnapshot() {
  return false
}

/** Returns true once the document has scrolled past the initial hero threshold. */
export function useScrolledPastHero(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}
