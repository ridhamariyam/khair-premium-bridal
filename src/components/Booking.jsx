import { motion } from 'framer-motion'
import { MessageCircle, Phone, MapPin, Info } from 'lucide-react'

const ease = [0.4,0,0.2,1]

const steps = [
  { n:'01', title:'Browse',   body:'Explore our collections on Instagram or ask us on WhatsApp.' },
  { n:'02', title:'Contact',  body:'Message on WhatsApp or call directly for urgent bookings.' },
  { n:'03', title:'Confirm',  body:'Confirm availability and your look is set for the big day.' },
]

export default function Booking() {
  return (
    <section id="book" className="bg-lift py-20 sm:py-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12">

        {/* Heading */}
        <motion.div initial={{ opacity:0, y:16 }} whileInView={{ opacity:1, y:0 }}
          transition={{ duration:0.55, ease }} viewport={{ once:true, margin:'-40px' }}
          className="mb-12">
          <p className="label text-gold mb-3">How It Works</p>
          <h2 className="font-display font-black text-cream leading-tight tracking-[-0.02em]"
            style={{ fontSize:'clamp(2rem, 4vw, 2.8rem)' }}>
            Book in 3 Steps
          </h2>
        </motion.div>

        {/* Steps — responsive grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-0 sm:gap-px mb-12"
          style={{ borderTop:'1px solid rgba(201,148,58,0.12)' }}>
          {steps.map((s, i) => (
            <motion.div key={s.n}
              initial={{ opacity:0, y:16 }} whileInView={{ opacity:1, y:0 }}
              transition={{ duration:0.5, delay:i*0.1, ease }}
              viewport={{ once:true, margin:'-30px' }}
              className="pt-7 pb-6 sm:px-8 first:pl-0 last:pr-0"
              style={{ borderTop: i > 0 ? '1px solid rgba(201,148,58,0.08)' : 'none' }}
              onMouseEnter={e => e.currentTarget.style.borderTopColor = 'rgba(201,148,58,0.18)'}
              onMouseLeave={e => e.currentTarget.style.borderTopColor = 'rgba(201,148,58,0.08)'}
            >
              <span className="font-display font-black text-gold/20 text-5xl leading-none block mb-5">{s.n}</span>
              <h3 className="font-display font-black text-cream text-xl mb-2">{s.title}</h3>
              <p className="font-serif text-cream/40 text-[0.97rem] leading-relaxed">{s.body}</p>
            </motion.div>
          ))}
        </div>

        {/* CTAs */}
        <motion.div initial={{ opacity:0 }} whileInView={{ opacity:1 }}
          transition={{ duration:0.5, delay:0.25 }} viewport={{ once:true }}
          className="flex flex-wrap gap-3 mb-10">
          <a href="https://wa.me/918891319922" target="_blank" rel="noopener noreferrer"
            className="btn-crimson">
            <MessageCircle size={14} strokeWidth={2} />
            WhatsApp Now
          </a>
          <a href="tel:+918891319922" className="btn-ghost">
            <Phone size={14} strokeWidth={2} />
            +91 88913 19922
          </a>
        </motion.div>

        {/* Info row */}
        <motion.div initial={{ opacity:0 }} whileInView={{ opacity:1 }}
          transition={{ duration:0.5, delay:0.35 }} viewport={{ once:true }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {/* Locations */}
          <div className="bg-surface border border-gold/10 p-5 hover:border-gold/25 transition-colors duration-300">
            <p className="label text-gold mb-4">Locations</p>
            {['Trikaripur','Payangadi','Thaliparamba'].map(l => (
              <div key={l} className="flex items-center gap-2.5 mb-2">
                <MapPin size={11} className="text-gold flex-shrink-0" strokeWidth={2} />
                <span className="font-serif text-cream/55 text-sm">{l}</span>
              </div>
            ))}
          </div>

          {/* Urgent */}
          <div className="bg-crimson/12 border border-crimson/25 p-5 hover:border-crimson/40 transition-colors duration-300">
            <div className="flex items-center gap-2 mb-3">
              <Phone size={12} className="text-gold" strokeWidth={2} />
              <p className="label text-gold">Urgent Orders</p>
            </div>
            <p className="font-serif text-cream/45 text-sm leading-relaxed">
              Call directly if WhatsApp has no reply.
            </p>
          </div>

          {/* Policy */}
          <div className="bg-surface border border-gold/8 p-5 hover:border-gold/20 transition-colors duration-300">
            <div className="flex items-center gap-2 mb-3">
              <Info size={12} className="text-gold" strokeWidth={2} />
              <p className="label text-gold">No Refund Policy</p>
            </div>
            <p className="font-serif text-cream/45 text-sm leading-relaxed">
              Bookings are final once confirmed.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
