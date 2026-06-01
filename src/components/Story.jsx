import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import storyImg from '../images/684529430_18176845276398815_7607040598443252886_n.jpg'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-70px' },
  transition: { duration: 0.75, delay, ease: [0.4, 0, 0.2, 1] },
})

export default function Story() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.0])

  return (
    <section id="story" ref={ref} className="bg-paper overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-[54%_46%] min-h-[88vh]">

          {/* ── Photo panel ─────────────────────────────────── */}
          <div className="relative overflow-hidden h-[65vw] lg:h-auto min-h-[360px]">
            <motion.img
              style={{ scale: imgScale }}
              src={storyImg}
              alt="Brides of Khair"
              className="w-full h-full object-cover object-top will-change-transform"
            />
            <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-paper to-transparent hidden lg:block" />
          </div>

          {/* ── Text panel ──────────────────────────────────── */}
          <div className="flex flex-col justify-center px-7 sm:px-12 lg:px-12 xl:px-14 py-14 lg:py-20">

            {/* Label */}
            <motion.span {...fadeUp(0)} className="label-text text-bronze block mb-7">
              Our Story
            </motion.span>

            {/* Section number — decorative, placed above headline with generous clearance */}
            <motion.div {...fadeUp(0.06)} className="mb-4 select-none pointer-events-none">
              <span
                className="font-display font-light text-bronze-pale/50"
                style={{ fontSize: 'clamp(4rem, 8vw, 6.5rem)', lineHeight: 1, letterSpacing: '-0.01em' }}
              >
                01
              </span>
            </motion.div>

            {/* Headline — clean editorial serif, no line-height collapse */}
            <motion.h2 {...fadeUp(0.12)}>
              <span
                className="font-display font-light italic text-ink block"
                style={{
                  fontSize:      'clamp(2rem, 3.8vw, 3.2rem)',
                  lineHeight:    1.18,
                  letterSpacing: '-0.01em',
                }}
              >
                Jewelry That
              </span>
              <span
                className="font-display font-light italic text-ink block"
                style={{
                  fontSize:      'clamp(2rem, 3.8vw, 3.2rem)',
                  lineHeight:    1.18,
                  letterSpacing: '-0.01em',
                }}
              >
                Feels Like You.
              </span>
            </motion.h2>

            {/* Body copy */}
            <motion.div {...fadeUp(0.22)} className="mt-7 space-y-4 max-w-[420px]">
              <p className="font-sans font-light text-stone text-[0.97rem] leading-[1.85]">
                At Brides of Khair, we believe every bride deserves to feel extraordinary —
                not just on her wedding day, but in every moment leading up to it.
              </p>
              <p className="font-sans font-light text-stone text-[0.97rem] leading-[1.85]">
                Our curated collection of premium bridal jewelry and outfits has adorned
                thousands of brides across Northern Kerala — each piece chosen for its
                artistry and its power to make you feel like yourself, only more.
              </p>
            </motion.div>

            {/* Trust line */}
            <motion.div {...fadeUp(0.32)} className="flex items-center gap-4 mt-9">
              <span className="rule" />
              <span className="label-text text-bronze">40K+ Brides Trust Us</span>
            </motion.div>

            {/* CTA */}
            <motion.div {...fadeUp(0.4)} className="mt-8">
              <a href="#gallery" className="btn-outline-dark">
                Explore the Collection
              </a>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  )
}
