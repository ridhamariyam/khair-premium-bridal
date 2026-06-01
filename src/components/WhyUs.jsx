import { motion } from 'framer-motion'
import { Gem, MapPin, MessageCircle, Zap, Instagram, Shield } from 'lucide-react'

const reasons = [
  {
    icon: Gem,
    title: 'Premium Rental Collections',
    body: 'Every piece is carefully chosen for its quality, craftsmanship, and bridal elegance — only the finest makes it to our collection.',
  },
  {
    icon: MapPin,
    title: 'Multiple Convenient Locations',
    body: 'Three boutiques across Northern Kerala — Trikaripur, Payangadi, and Thaliparamba — so you\'re never far from your dream look.',
  },
  {
    icon: MessageCircle,
    title: 'Seamless WhatsApp Booking',
    body: 'No lengthy forms or appointments needed. Simply message us on WhatsApp and we\'ll guide you through the entire process.',
  },
  {
    icon: Zap,
    title: 'Urgent Order Support',
    body: 'Need something last minute? We handle urgent orders. Call us directly if WhatsApp isn\'t available for quick assistance.',
  },
  {
    icon: Instagram,
    title: 'Trusted by 40,000+ Brides',
    body: 'Our Instagram community of over 40,800 followers speaks for itself — Khair is Kerala\'s most trusted bridal rental boutique.',
  },
  {
    icon: Shield,
    title: 'Carefully Maintained Pieces',
    body: 'Every item in our collection is inspected, cleaned, and maintained to the highest standards before each rental.',
  },
]

export default function WhyUs() {
  return (
    <section className="py-24 lg:py-32 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-champagne-50/40 to-transparent pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-1/4 h-2/3 bg-gradient-to-r from-blush-50/30 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Heading */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
            viewport={{ once: true, margin: '-80px' }}
          >
            <span className="section-label">Why Khair</span>
            <h2 className="font-display mt-4 text-3xl sm:text-4xl lg:text-5xl font-semibold text-espresso leading-tight">
              The Khair{' '}
              <span className="italic text-maroon-500">Difference</span>
            </h2>
            <div className="divider-ornament mt-6 max-w-[200px]">
              <span>What sets us apart</span>
            </div>
            <p className="font-serif mt-6 text-lg text-espresso/65 leading-relaxed">
              We don't just rent bridal collections — we help you create
              memories that last a lifetime. Here's what makes every bride
              choose Khair.
            </p>

            {/* Feature highlight */}
            <div className="mt-10 p-6 bg-maroon-500 rounded-[2px] relative overflow-hidden">
              <div className="absolute -top-8 -right-8 w-24 h-24 rounded-full bg-white/5" />
              <div className="absolute -bottom-4 -left-4 w-16 h-16 rounded-full bg-white/5" />
              <p className="font-serif text-white/90 text-lg leading-relaxed italic relative z-10">
                "From the first WhatsApp message to the final fitting, we
                ensure every bride feels like royalty."
              </p>
              <div className="mt-4 flex items-center gap-3 relative z-10">
                <div className="w-8 h-8 rounded-full bg-champagne-400/30 flex items-center justify-center text-sm">
                  👑
                </div>
                <div>
                  <p className="font-sans text-[0.65rem] tracking-widest uppercase text-champagne-300">
                    Khair Bridal Team
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Reasons grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {reasons.map((r, i) => (
              <motion.div
                key={r.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.08, ease: [0.4, 0, 0.2, 1] }}
                viewport={{ once: true, margin: '-40px' }}
                className="group p-5 border border-champagne-200/40 rounded-[2px] hover:border-champagne-400/60 hover:bg-champagne-50/30 transition-all duration-400 bg-ivory"
              >
                <div className="w-9 h-9 rounded-full bg-champagne-100 group-hover:bg-champagne-200 flex items-center justify-center transition-colors duration-300 mb-3">
                  <r.icon size={16} strokeWidth={1.5} className="text-champagne-600" />
                </div>
                <h3 className="font-sans text-sm font-semibold text-espresso mb-1.5 leading-tight group-hover:text-maroon-500 transition-colors duration-300">
                  {r.title}
                </h3>
                <p className="font-serif text-sm text-espresso/55 leading-relaxed">
                  {r.body}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
