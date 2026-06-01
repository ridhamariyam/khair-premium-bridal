import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, X, Phone, ArrowUpRight } from 'lucide-react'
import logo from '../images/transparent_icon.png'

export default function FloatingWhatsApp() {
  const [open, setOpen] = useState(false)

  return (
    <div className="fixed bottom-6 right-5 z-50 flex flex-col items-end gap-4">

      {/* ── Popup card ───────────────────────────────────── */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="popup"
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0,  scale: 1    }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            style={{
              width: 292,
              background: '#FFFDFB',
              boxShadow: '0 20px 60px -8px rgba(17,17,17,0.18), 0 4px 16px -4px rgba(17,17,17,0.08)',
              border: '1px solid rgba(184,138,68,0.18)',
            }}
          >
            {/* Header — logo + close */}
            <div
              className="flex items-center justify-between px-5 pt-5 pb-4"
              style={{ borderBottom: '1px solid rgba(184,138,68,0.12)' }}
            >
              <img src={logo} alt="Brides of Khair" style={{ width: 110, height: 'auto' }} />
              <button
                onClick={() => setOpen(false)}
                className="text-stone/50 hover:text-ink transition-colors duration-200 p-1"
                aria-label="Close"
              >
                <X size={15} strokeWidth={1.75} />
              </button>
            </div>

            {/* Body */}
            <div className="px-5 pt-5 pb-6">

              {/* Online indicator */}
              <div className="flex items-center gap-2 mb-5">
                <span className="w-2 h-2 rounded-full bg-green-500 inline-block" />
                <span className="font-sans font-light text-stone text-xs tracking-wide">
                  Typically replies within minutes
                </span>
              </div>

              {/* Message bubble */}
              <div
                className="font-serif font-light text-ink text-[0.97rem] leading-[1.75] mb-6 px-4 py-4"
                style={{
                  background: '#F8F5F0',
                  borderLeft: '2px solid rgba(184,138,68,0.35)',
                }}
              >
                Hello there 👋
                <br />
                Looking for your perfect bridal look? We'd love to help you find it.
              </div>

              {/* Primary CTA — WhatsApp */}
              <a
                href="https://wa.me/918891319922?text=Hello!%20I%20am%20interested%20in%20your%20bridal%20rental%20collections."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2.5 font-sans font-medium text-[0.72rem] tracking-[0.15em] uppercase text-white transition-all duration-280"
                style={{
                  background: '#25D366',
                  padding: '12px 16px',
                  textDecoration: 'none',
                  marginBottom: 10,
                }}
                onMouseEnter={e => e.currentTarget.style.background = '#1DA851'}
                onMouseLeave={e => e.currentTarget.style.background = '#25D366'}
              >
                <WhatsAppIcon />
                Chat on WhatsApp
              </a>

              {/* Secondary CTA — Call */}
              <a
                href="tel:+918891319922"
                className="w-full flex items-center justify-center gap-2 font-sans font-medium text-[0.72rem] tracking-[0.15em] uppercase transition-all duration-280"
                style={{
                  color: '#6B6560',
                  border: '1.5px solid rgba(107,101,96,0.28)',
                  padding: '11px 16px',
                  textDecoration: 'none',
                  background: 'transparent',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.color       = '#111111'
                  e.currentTarget.style.borderColor = 'rgba(17,17,17,0.4)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.color       = '#6B6560'
                  e.currentTarget.style.borderColor = 'rgba(107,101,96,0.28)'
                }}
              >
                <Phone size={12} strokeWidth={2} />
                +91 88913 19922
              </a>

              {/* Policy note */}
              <p className="font-sans font-light text-stone/45 text-[0.6rem] tracking-wide text-center mt-4">
                Urgent order? Please call us directly.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── FAB ──────────────────────────────────────────── */}
      <motion.button
        onClick={() => setOpen(v => !v)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.93 }}
        aria-label={open ? 'Close chat' : 'Chat with us'}
        className="relative flex items-center justify-center rounded-full text-white transition-all duration-300"
        style={{
          width: 56, height: 56,
          background: open ? '#111111' : '#25D366',
          boxShadow: open
            ? '0 4px 20px -4px rgba(17,17,17,0.40)'
            : '0 6px 24px -4px rgba(37,211,102,0.55)',
        }}
      >
        <AnimatePresence mode="wait">
          {open ? (
            <motion.span key="x"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.18 }}>
              <X size={20} strokeWidth={2} />
            </motion.span>
          ) : (
            <motion.span key="wa"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.18 }}>
              <WhatsAppIcon size={24} />
            </motion.span>
          )}
        </AnimatePresence>

        {/* Pulse ring — only when closed */}
        {!open && (
          <span
            className="absolute inset-0 rounded-full animate-ping"
            style={{ background: 'rgba(37,211,102,0.30)' }}
          />
        )}
      </motion.button>
    </div>
  )
}

/* Native WhatsApp SVG icon — more recognizable than lucide MessageCircle */
function WhatsAppIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  )
}
