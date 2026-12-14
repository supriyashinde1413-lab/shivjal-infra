import type { ReactNode } from 'react'
import { FloatingWhatsAppButton } from '@/components/contact'
import { Footer } from './Footer'
import { Navbar } from './Navbar'

export interface PageShellProps {
  children: ReactNode
  /** When true, main starts at y=0 behind the transparent navbar over the full-screen hero. */
  overlayHero?: boolean
}

/** Shared structural shell ensuring consistent header and footer across all eight pages. */
export function PageShell({ children, overlayHero = false }: PageShellProps) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100svh' }}>
      <a href="#main-content" className="si-skip-link">
        Skip to main content
      </a>
      <Navbar transparentOverHero={overlayHero} />
      <main
        id="main-content"
        tabIndex={-1}
        style={{
          flex: 1,
          paddingTop: overlayHero ? 0 : 'var(--nav-height)',
        }}
      >
        {children}
      </main>
      <Footer />
      <FloatingWhatsAppButton />
    </div>
  )
}
