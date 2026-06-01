import { motion } from 'framer-motion'
import { Phone, MessageCircle } from 'lucide-react'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.65, delay, ease: [0.4, 0, 0.2, 1] },
})

const cities = [
  { name: 'Trikaripur', region: 'Kasaragod', note: 'Flagship Boutique' },
  { name: 'Payangadi',  region: 'Kannur',    note: 'Bridal Studio'     },
  { name: 'Thaliparamba',region: 'Kannur',   note: 'Collection Centre' },
]

export default function Locations() {
  return (
    <section id="book" className="bg-paper py-20 sm:py-24 lg:py-28">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-12 lg:gap-16 items-start">

          {/* Left — typographic city layout */}
          <div>
            <motion.span {...fadeUp(0)} className="label-text text-bronze">Where to Find Us</motion.span>

            <div className="mt-10 space-y-0 divide-y divide-bronze-pale">
              {cities.map((city, i) => (
                <motion.div
                  key={city.name}
                  {...fadeUp(0.1 + i * 0.1)}
                  className="group flex items-baseline justify-between py-6 sm:py-7 cursor-default"
                >
                  <div className="flex items-baseline gap-5 sm:gap-8">
                    <span className="label-text text-bronze/40 hidden sm:block">0{i + 1}</span>
                    <h3
                      className="headline-upright text-ink group-hover:text-bronze transition-colors duration-400"
                      style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)' }}
                    >
                      {city.name}
                    </h3>
                  </div>
                  <div className="text-right hidden sm:block">
                    <p className="label-text text-stone">{city.note}</p>
                    <p className="label-text text-stone/50 mt-1">{city.region}, Kerala</p>
                  </div>
                  {/* Mobile */}
                  <div className="sm:hidden">
                    <p className="label-text text-stone/50">{city.region}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.p {...fadeUp(0.4)} className="mt-8 font-sans font-light text-stone text-sm leading-relaxed max-w-md">
              Three boutiques across Northern Kerala — each stocked with our full collection of
              premium bridal jewelry and outfits, ready for your special occasion.
            </motion.p>
          </div>

          {/* Right — contact block */}
          <motion.div
            {...fadeUp(0.3)}
            className="lg:pt-16 flex flex-col gap-6"
          >
            <div>
              <p className="label-text text-bronze mb-4">Book Your Look</p>
              <p className="font-sans font-light text-stone text-sm leading-relaxed max-w-[220px]">
                Contact us on WhatsApp or call directly. For urgent orders, always call.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <a href="https://wa.me/918891319922" target="_blank" rel="noopener noreferrer"
                className="btn-wine">
                <MessageCircle size={14} strokeWidth={2} />
                WhatsApp Now
              </a>
              <a href="tel:+918891319922" className="btn-outline-dark">
                <Phone size={14} strokeWidth={2} />
                +91 88913 19922
              </a>
            </div>

            <div className="pt-4 border-t border-bronze-pale">
              <p className="label-text text-stone/50 text-[0.58rem]">
                No Refund Policy · Urgent orders: please call
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
