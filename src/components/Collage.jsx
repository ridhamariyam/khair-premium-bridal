import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
// Each of these 3 photos appears ONLY in this section
import imgJewelry  from '../images/670955778_18175270504398815_8300335163866304431_n.jpg'
import imgMehndi   from '../images/685023952_18176845246398815_5590970143243185269_n.jpg'
import imgPink     from '../images/685997981_18176844901398815_6395334740092020500_n.jpg'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.75, delay, ease: [0.4, 0, 0.2, 1] },
})

export default function Collage() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })

  const y1 = useTransform(scrollYProgress, [0, 1], ['0px', '-50px'])
  const y2 = useTransform(scrollYProgress, [0, 1], ['0px',  '35px'])
  const y3 = useTransform(scrollYProgress, [0, 1], ['0px', '-30px'])

  return (
    <section id="gallery" ref={ref} className="bg-pearl py-20 sm:py-24 lg:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5 mb-14 sm:mb-16">
          <div>
            <motion.span {...fadeUp(0)} className="label-text text-bronze">The Collection</motion.span>
            <motion.h2
              {...fadeUp(0.08)}
              className="headline text-ink mt-3"
              style={{ fontSize: 'clamp(2.4rem, 5vw, 4rem)' }}
            >
              Adorned.<br />Cherished.<br />Remembered.
            </motion.h2>
          </div>
          <motion.p {...fadeUp(0.14)}
            className="font-sans font-light text-stone text-base leading-relaxed max-w-xs sm:text-right">
            A glimpse of the moments we help create.
          </motion.p>
        </div>

        {/* ── Desktop: overlapping 3-photo layout ─────────────────── */}
        <div className="hidden md:block relative" style={{ height: 580 }}>

          {/* Jewelry — large left anchor */}
          <motion.div
            style={{ y: y1, width: '42%', height: '85%', top: 0, left: 0 }}
            className="absolute overflow-hidden will-change-transform">
            <motion.img {...fadeUp(0.06)} src={imgJewelry} alt="Bridal jewelry"
              className="img-cover object-center hover:scale-[1.04] transition-transform duration-700" />
          </motion.div>

          {/* Mehndi — overlapping center-right */}
          <motion.div
            style={{ y: y2, width: '34%', height: '62%', top: '8%', left: '36%' }}
            className="absolute overflow-hidden will-change-transform z-10">
            <motion.img {...fadeUp(0.14)} src={imgMehndi} alt="Mehndi detail"
              className="img-cover object-center hover:scale-[1.04] transition-transform duration-700" />
          </motion.div>

          {/* Pink jewelry — bottom right */}
          <motion.div
            style={{ y: y3, width: '30%', height: '55%', bottom: 0, right: 0 }}
            className="absolute overflow-hidden will-change-transform">
            <motion.img {...fadeUp(0.22)} src={imgPink} alt="Bridal attire"
              className="img-cover object-top hover:scale-[1.04] transition-transform duration-700" />
          </motion.div>

          {/* Floating editorial text — sits in negative space */}
          <motion.div {...fadeUp(0.32)}
            className="absolute z-20 bottom-[18%] left-[46%]">
            <p className="font-display italic font-light text-stone/50 text-sm leading-relaxed">
              Premium Bridal<br />Rentals · Kerala
            </p>
          </motion.div>
        </div>

        {/* ── Mobile: stacked layout ─────────────────────────────── */}
        <div className="md:hidden space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <motion.div {...fadeUp(0)} className="aspect-[3/4] overflow-hidden">
              <img src={imgJewelry} alt="Bridal jewelry" className="img-cover object-center" />
            </motion.div>
            <div className="flex flex-col gap-3">
              <motion.div {...fadeUp(0.08)} className="aspect-square overflow-hidden">
                <img src={imgMehndi} alt="Mehndi detail" className="img-cover object-center" />
              </motion.div>
              <motion.div {...fadeUp(0.14)} className="aspect-square overflow-hidden">
                <img src={imgPink} alt="Bridal attire" className="img-cover object-top" />
              </motion.div>
            </div>
          </div>
        </div>

        {/* Instagram */}
        <motion.div {...fadeUp(0.28)}
          className="flex items-center justify-between mt-10 pt-7 border-t border-bronze-pale flex-wrap gap-4">
          <p className="font-sans font-light text-stone text-sm">10,000+ bridal looks on Instagram</p>
          <a href="https://www.instagram.com/brides_of_khair" target="_blank" rel="noopener noreferrer"
            className="label-text text-bronze hover:text-bronze-light transition-colors duration-250">
            Follow @brides_of_khair →
          </a>
        </motion.div>
      </div>
    </section>
  )
}
