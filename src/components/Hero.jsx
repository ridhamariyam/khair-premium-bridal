import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import heroImg from '../images/670785133_18175270525398815_3904157685930715862_n.jpg'

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })

  // Parallax: image moves slower than scroll
  const imgY    = useTransform(scrollYProgress, [0, 1], ['0%', '22%'])
  // Headline fades and rises as you scroll away
  const textY   = useTransform(scrollYProgress, [0, 0.6], ['0%', '-18%'])
  const textOp  = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  return (
    <section ref={ref} className="relative h-screen min-h-[600px] overflow-hidden">

      {/* Parallax image */}
      <motion.div style={{ y: imgY }} className="absolute inset-0 will-change-transform">
        <img
          src={heroImg}
          alt="Brides of Khair"
          className="w-full h-full object-cover object-center scale-110"
        />
      </motion.div>

      {/* Layered overlays for cinematic depth */}
      <div className="absolute inset-0 bg-gradient-to-r from-ink/65 via-ink/30 to-ink/10" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-ink/25" />

      {/* Film-grain texture */}
      <div className="absolute inset-0 opacity-[0.04] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Content */}
      <motion.div
        style={{ y: textY, opacity: textOp }}
        className="absolute inset-0 flex flex-col justify-end px-6 sm:px-10 lg:px-16 pb-16 sm:pb-20"
      >
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="label-text text-white/60 mb-6 sm:mb-8"
        >
          Brides of Khair — Trikaripur · Payangadi · Thaliparamba
        </motion.p>

        <div className="overflow-hidden">
          <motion.h1
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            transition={{ duration: 1.1, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="headline text-white"
            style={{ fontSize: 'clamp(3.6rem, 9.5vw, 8.5rem)' }}
          >
            Every Queen
          </motion.h1>
        </div>
        <div className="overflow-hidden">
          <motion.h1
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            transition={{ duration: 1.1, delay: 0.72, ease: [0.16, 1, 0.3, 1] }}
            className="headline text-white/90"
            style={{ fontSize: 'clamp(3.6rem, 9.5vw, 8.5rem)' }}
          >
            Has Her Moment.
          </motion.h1>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="flex items-center gap-6 mt-10 sm:mt-12"
        >
          <a href="#story" className="btn-outline-white !text-[0.68rem]">
            Discover the Collection
          </a>
          <a href="https://wa.me/918891319922" target="_blank" rel="noopener noreferrer"
            className="label-text text-white/60 hover:text-white transition-colors duration-300">
            Book on WhatsApp →
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="absolute bottom-8 right-8 sm:right-10 flex flex-col items-center gap-3"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          className="w-px h-12 bg-gradient-to-b from-transparent via-white/40 to-white/80"
        />
        <span className="label-text text-white/40 [writing-mode:vertical-rl] text-[0.55rem]">
          Scroll
        </span>
      </motion.div>

      {/* Bottom edge fade into page background */}
      <div className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-paper to-transparent" />
    </section>
  )
}
