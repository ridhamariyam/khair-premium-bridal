import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import bgImg from '../images/689303276_18176845216398815_6556479882443599143_n.jpg'

export default function FinalCTA() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['-10%', '10%'])

  return (
    <section ref={ref} className="relative h-screen min-h-[600px] overflow-hidden flex items-center">

      {/* Parallax image */}
      <motion.div style={{ y: imgY }} className="absolute inset-0 will-change-transform">
        <img src={bgImg} alt="" className="w-full h-full object-cover object-top scale-110" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-r from-ink/75 via-ink/50 to-ink/25" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-10">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="label-text text-white/50 mb-7">Begin Your Journey</p>

          <h2
            className="headline text-white"
            style={{ fontSize: 'clamp(3rem, 8vw, 7rem)' }}
          >
            Ready For Your
          </h2>
          <h2
            className="headline"
            style={{
              fontSize: 'clamp(3rem, 8vw, 7rem)',
              color: '#D4A862',
            }}
          >
            Dream Bridal Look?
          </h2>

          <div className="flex flex-wrap items-center gap-5 mt-12">
            <a href="https://wa.me/918891319922" target="_blank" rel="noopener noreferrer"
              className="btn-wine !py-4 !px-8">
              <MessageCircle size={16} strokeWidth={2} />
              WhatsApp Now
            </a>
            <a href="tel:+918891319922"
              className="label-text text-white/55 hover:text-white transition-colors duration-300">
              Or call +91 88913 19922 →
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
