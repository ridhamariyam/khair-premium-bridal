import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

// No photos here — editorial typography layout, Vogue-contents style
const collections = [
  { index: '01', name: 'Bridal Jewelry Sets',       note: 'Necklaces · Maang Tikka · Bangles · Earrings' },
  { index: '02', name: 'Bridal Outfits',             note: 'Sarees · Lehengas · Kerala Traditional' },
  { index: '03', name: 'Engagement Looks',           note: 'Complete jewellery & outfit combos' },
  { index: '04', name: 'Reception Looks',            note: 'Contemporary & Indo-Western styles' },
  { index: '05', name: 'Traditional Kerala Bridal',  note: 'Kasavu · Palakka · Lakshmi Sets' },
  { index: '06', name: 'Party Wear Rentals',         note: 'Sangeet · Mehendi · Family Functions' },
]

export default function Featured() {
  return (
    <section id="looks" className="bg-paper py-20 sm:py-24 lg:py-28">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">

        {/* Heading */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12 sm:mb-14">
          <div>
            <motion.span
              initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
              viewport={{ once: true }} transition={{ duration: 0.6 }}
              className="label-text text-bronze">What We Offer</motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.08 }}
              className="headline text-ink mt-3"
              style={{ fontSize: 'clamp(2rem, 4.5vw, 3.4rem)' }}
            >
              Every Look,<br />Perfectly Curated.
            </motion.h2>
          </div>
          <motion.a
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
            viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.15 }}
            href="https://wa.me/918891319922" target="_blank" rel="noopener noreferrer"
            className="btn-wine self-start sm:self-end">
            Book on WhatsApp
          </motion.a>
        </div>

        {/* Collection list — editorial typography grid */}
        <div className="divide-y divide-bronze-pale">
          {collections.map((c, i) => (
            <motion.a
              key={c.index}
              href="https://wa.me/918891319922" target="_blank" rel="noopener noreferrer"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.55, delay: i * 0.07, ease: [0.4, 0, 0.2, 1] }}
              className="group flex items-center justify-between gap-6 py-6 sm:py-7 cursor-pointer"
              style={{ textDecoration: 'none' }}
            >
              <div className="flex items-baseline gap-5 sm:gap-8 min-w-0">
                <span className="label-text text-bronze/40 flex-shrink-0 hidden sm:block">{c.index}</span>
                <div className="min-w-0">
                  <h3
                    className="headline-upright text-ink group-hover:text-wine transition-colors duration-300 truncate"
                    style={{ fontSize: 'clamp(1.3rem, 2.8vw, 2rem)' }}
                  >
                    {c.name}
                  </h3>
                  <p className="label-text text-stone/55 mt-1 hidden sm:block">{c.note}</p>
                </div>
              </div>
              <ArrowRight
                size={18}
                strokeWidth={1.5}
                className="text-bronze/40 group-hover:text-wine group-hover:translate-x-1 transition-all duration-300 flex-shrink-0"
              />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
