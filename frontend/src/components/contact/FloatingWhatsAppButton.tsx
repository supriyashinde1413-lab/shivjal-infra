import { MessageCircle, X } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { buildWhatsAppUrl, OFFICIAL_CONTACT_INFO } from '@/data'
import { usePrefersReducedMotion } from '@/hooks'

/** Premium floating WhatsApp contact button opening official company WhatsApp when configured. */
export function FloatingWhatsAppButton() {
  const [noticeOpen, setNoticeOpen] = useState(false)
  const reducedMotion = usePrefersReducedMotion()
  const whatsappNumber = OFFICIAL_CONTACT_INFO.whatsappNumber

  if (whatsappNumber) {
    const href = buildWhatsAppUrl(whatsappNumber)

    return (
      <div className="si-whatsapp-float">
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="si-whatsapp-btn"
          aria-label="Chat on WhatsApp with SHIVJAL INFRA"
        >
          <MessageCircle size={20} aria-hidden="true" />
          <span className="si-whatsapp-btn__label">WhatsApp</span>
        </a>
      </div>
    )
  }

  return (
    <div className="si-whatsapp-float">
      <AnimatePresence>
        {noticeOpen && (
          <motion.div
            className="si-whatsapp-popover"
            role="dialog"
            aria-label="WhatsApp Configuration Status"
            initial={reducedMotion ? false : { opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: reducedMotion ? 0.01 : 0.22 }}
          >
            <div className="si-whatsapp-popover__head">
              <strong>WhatsApp Advisory Desk</strong>
              <button
                type="button"
                className="si-whatsapp-popover__close"
                aria-label="Close WhatsApp notice"
                onClick={() => setNoticeOpen(false)}
              >
                <X size={14} />
              </button>
            </div>
            <p>
              Official WhatsApp number is pending verification. Please check back once live
              company contact details are published.
            </p>
            <Link
              to="/contact"
              className="si-whatsapp-popover__link"
              onClick={() => setNoticeOpen(false)}
            >
              Open Contact Page
            </Link>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        className="si-whatsapp-btn"
        aria-expanded={noticeOpen}
        aria-label="WhatsApp contact status"
        onClick={() => setNoticeOpen((prev) => !prev)}
      >
        <MessageCircle size={20} aria-hidden="true" />
        <span className="si-whatsapp-btn__label">WhatsApp</span>
      </button>
    </div>
  )
}
