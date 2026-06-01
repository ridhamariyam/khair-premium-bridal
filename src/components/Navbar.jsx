import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import logo from '../images/transparent_icon.png'

const LEFT_LINKS  = [{ href: '#story', label: 'Story' }, { href: '#gallery', label: 'Gallery' }]
const RIGHT_LINKS = [{ href: '#looks', label: 'Looks' }]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open,     setOpen]     = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 72)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const linkColor   = scrolled ? '#6B6560'             : 'rgba(255,255,255,0.80)'
  const linkHover   = scrolled ? '#111111'              : '#ffffff'
  const bookColor   = scrolled ? '#8B1E1E'              : '#ffffff'
  const bookBorder  = scrolled ? '#8B1E1E'              : 'rgba(255,255,255,0.55)'
  const bookHoverBg = scrolled ? '#8B1E1E'              : 'rgba(255,255,255,0.14)'

  return (
    <>
      <motion.nav
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="fixed inset-x-0 top-0 z-50 transition-all duration-500"
        style={{
          background: scrolled
            ? 'rgba(255,253,251,0.97)'
            : 'linear-gradient(to bottom, rgba(10,10,10,0.52) 0%, rgba(10,10,10,0.10) 70%, transparent 100%)',
          backdropFilter: scrolled ? 'blur(14px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(184,138,68,0.16)' : 'none',
          boxShadow: scrolled ? '0 1px 20px -4px rgba(17,17,17,0.07)' : 'none',
        }}
      >
        {/* Three-column layout: links | LOGO | links+cta */}
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="hidden md:grid md:grid-cols-[1fr_auto_1fr] items-center h-[76px] lg:h-[80px]">

            {/* Left links */}
            <div className="flex items-center gap-8 lg:gap-10">
              {LEFT_LINKS.map(({ href, label }) => (
                <NavLink key={href} href={href} color={linkColor} hover={linkHover}>{label}</NavLink>
              ))}
            </div>

            {/* CENTER — Brand logo, prominent */}
            <a href="#" className="flex items-center justify-center px-6">
              <img
                src={logo}
                alt="Brides of Khair"
                className="h-auto object-contain transition-all duration-500"
                style={{
                  width: scrolled ? '130px' : '142px',
                  filter: scrolled
                    ? 'none'
                    : 'drop-shadow(0 1px 4px rgba(0,0,0,0.55)) brightness(1.05)',
                }}
              />
            </a>

            {/* Right: link + CTA */}
            <div className="flex items-center justify-end gap-8 lg:gap-10">
              {RIGHT_LINKS.map(({ href, label }) => (
                <NavLink key={href} href={href} color={linkColor} hover={linkHover}>{label}</NavLink>
              ))}
              <BookNowBtn
                color={bookColor}
                border={bookBorder}
                hoverBg={bookHoverBg}
                scrolled={scrolled}
              />
            </div>
          </div>

          {/* Mobile row */}
          <div className="md:hidden flex items-center justify-between h-[68px]">
            <a href="#">
              <img
                src={logo}
                alt="Brides of Khair"
                style={{
                  width: '108px',
                  height: 'auto',
                  filter: scrolled
                    ? 'none'
                    : 'drop-shadow(0 1px 4px rgba(0,0,0,0.55)) brightness(1.05)',
                }}
              />
            </a>
            <button
              onClick={() => setOpen(v => !v)}
              className="p-2 transition-colors duration-300"
              style={{ color: scrolled ? '#111111' : '#ffffff' }}
              aria-label="Menu"
            >
              {open ? <X size={22} strokeWidth={1.75} /> : <Menu size={22} strokeWidth={1.75} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="mob"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-x-0 top-[68px] z-40 md:hidden"
            style={{
              background: 'rgba(255,253,251,0.98)',
              backdropFilter: 'blur(18px)',
              borderBottom: '1px solid rgba(184,138,68,0.14)',
            }}
          >
            <div className="px-6 pt-5 pb-7 flex flex-col gap-5">
              <img src={logo} alt="Brides of Khair" style={{ width: 96, height: 'auto' }} className="mb-1" />
              <div style={{ height: 1, background: 'rgba(184,138,68,0.15)' }} />
              {[...LEFT_LINKS, ...RIGHT_LINKS, { href: '#book', label: 'Book Now' }].map(({ href, label }) => (
                <a
                  key={href}
                  href={href}
                  onClick={() => setOpen(false)}
                  className="font-sans text-sm font-medium tracking-[0.18em] uppercase"
                  style={{ color: label === 'Book Now' ? '#8B1E1E' : '#6B6560', textDecoration: 'none' }}
                >
                  {label}
                </a>
              ))}
              <div style={{ height: 1, background: 'rgba(184,138,68,0.15)' }} />
              <a href="tel:+918891319922" onClick={() => setOpen(false)}
                className="font-sans font-light text-sm text-stone" style={{ textDecoration: 'none' }}>
                +91 88913 19922
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

function NavLink({ href, color, hover, children }) {
  return (
    <a
      href={href}
      className="font-sans text-[0.7rem] font-medium tracking-[0.18em] uppercase transition-colors duration-300"
      style={{ color, textDecoration: 'none' }}
      onMouseEnter={e => e.currentTarget.style.color = hover}
      onMouseLeave={e => e.currentTarget.style.color = color}
    >
      {children}
    </a>
  )
}

function BookNowBtn({ color, border, hoverBg, scrolled }) {
  return (
    <a
      href="https://wa.me/918891319922"
      target="_blank"
      rel="noopener noreferrer"
      className="font-sans text-[0.7rem] font-medium tracking-[0.18em] uppercase transition-all duration-300"
      style={{
        color,
        border: `1.5px solid ${border}`,
        padding: '9px 20px',
        textDecoration: 'none',
        background: 'transparent',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.background   = hoverBg
        e.currentTarget.style.color        = '#fff'
        e.currentTarget.style.borderColor  = scrolled ? '#8B1E1E' : 'rgba(255,255,255,0.8)'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.background   = 'transparent'
        e.currentTarget.style.color        = color
        e.currentTarget.style.borderColor  = border
      }}
    >
      Book Now
    </a>
  )
}
