import { motion } from 'framer-motion'
import { Sparkles, Award, Users } from 'lucide-react'
import imgBrideWindow from '../images/684529430_18176845276398815_7607040598443252886_n.jpg'

const pillars = [
  {
    icon: Sparkles,
    title: 'Curated Collections',
    body: 'Each piece in our rental collection is hand-selected for its artistry, quality, and bridal elegance.',
  },
  {
    icon: Award,
    title: 'Trusted by Thousands',
    body: 'Over 40,000 brides across Northern Kerala follow and trust us for their most special moments.',
  },
  {
    icon: Users,
    title: 'Personal Styling',
    body: 'Our team helps you choose the perfect look that complements your personality and wedding theme.',
  },
]

export default function About() {
  return (
    <section id="about" className="py-24 lg:py-32 bg-ivory overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* ─── Visual Column ────────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: [0.4, 0, 0.2, 1] }}
            viewport={{ once: true, margin: '-80px' }}
            className="relative"
          >
            <div className="relative aspect-[4/5] max-w-sm mx-auto lg:max-w-none">
              {/* Shadow card behind */}
              <div className="absolute inset-0 translate-x-4 translate-y-4 bg-champagne-200/30 rounded-[2px]" />

              {/* Real bridal image */}
              <div className="relative w-full h-full overflow-hidden rounded-[2px] shadow-luxury-lg">
                <img
                  src={imgBrideWindow}
                  alt="Bride in premium outfit rental"
                  className="w-full h-full object-cover object-top"
                />
                {/* Soft vignette bottom */}
                <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-espresso/50 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 z-10">
                  <div className="divider-ornament justify-start">
                    <span className="text-champagne-200">Brides of Khair</span>
                  </div>
                  <p className="font-serif italic text-white/80 text-sm mt-1">
                    "Every Queen's Desire"
                  </p>
                </div>
              </div>

              {/* Right accent line */}
              <div className="absolute -right-4 top-12 bottom-12 w-px bg-gradient-to-b from-transparent via-champagne-400/50 to-transparent" />
            </div>

            {/* Floating badge */}
            <motion.div
              animate={{ rotate: [-0.8, 0.8, -0.8] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-5 -right-5 bg-white shadow-luxury border border-champagne-200/50 rounded-[2px] px-4 py-3 hidden sm:block z-10"
            >
              <p className="font-sans text-[0.6rem] tracking-widest uppercase text-champagne-500">
                Kerala's Choice
              </p>
              <p className="font-display text-maroon-500 text-lg font-semibold mt-0.5 leading-tight">
                #1 Bridal Rental
              </p>
            </motion.div>
          </motion.div>

          {/* ─── Text Column ──────────────────────────────────────── */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
              viewport={{ once: true, margin: '-80px' }}
            >
              <span className="section-label">Our Story</span>
              <h2 className="font-display mt-4 text-3xl sm:text-4xl lg:text-5xl font-semibold text-espresso leading-tight">
                Where Every Bride Finds Her{' '}
                <span className="italic text-maroon-500">Finest Look</span>
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15, ease: [0.4, 0, 0.2, 1] }}
              viewport={{ once: true, margin: '-80px' }}
            >
              <p className="font-serif mt-6 text-lg leading-relaxed text-espresso/70">
                Khair Premium Bridal Rentals was born from a belief that every bride
                deserves to feel extraordinary — without compromise. We bring together
                the finest bridal jewelry sets, traditional Kerala outfits, and
                contemporary reception looks under one roof.
              </p>
              <p className="font-serif mt-4 text-lg leading-relaxed text-espresso/70">
                With boutiques in Trikaripur, Payangadi, and Thaliparamba, we are
                honored to serve brides across Northern Kerala. Our collections are
                carefully curated, our pieces impeccably maintained, and our passion
                for bridal beauty is unwavering.
              </p>
            </motion.div>

            {/* Pillars */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.4, 0, 0.2, 1] }}
              viewport={{ once: true, margin: '-80px' }}
              className="mt-10 flex flex-col gap-6"
            >
              {pillars.map((p) => (
                <div key={p.title} className="flex items-start gap-4">
                  <div className="w-9 h-9 rounded-full bg-champagne-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <p.icon size={16} strokeWidth={1.5} className="text-champagne-600" />
                  </div>
                  <div>
                    <h3 className="font-sans text-sm font-semibold text-espresso tracking-wide">
                      {p.title}
                    </h3>
                    <p className="font-serif text-base text-espresso/60 mt-1 leading-relaxed">
                      {p.body}
                    </p>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
