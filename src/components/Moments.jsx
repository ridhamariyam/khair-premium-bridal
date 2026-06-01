import { motion } from 'framer-motion'

// Pure dark ink section — no photo background, editorial quote layout
const moments = [
  {
    quote: '"I had never felt more beautiful in my life. The jewelry was everything I dreamed of."',
    name: 'Fathima',
    occasion: 'Wedding, 2025',
  },
  {
    quote: '"Every single piece felt crafted just for me. Brides of Khair made my wedding day perfect."',
    name: 'Nadia',
    occasion: 'Engagement, 2025',
  },
  {
    quote: '"The moment I wore the necklace I knew — this was exactly how I wanted to feel."',
    name: 'Zara',
    occasion: 'Reception, 2025',
  },
]

export default function Moments() {
  return (
    <section style={{ background: '#111111' }} className="py-20 sm:py-28 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">

        {/* Header */}
        <div className="mb-14 sm:mb-18">
          <motion.span
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
            viewport={{ once: true }} transition={{ duration: 0.6 }}
            className="label-text text-bronze">Bride Stories</motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.75, delay: 0.08 }}
            className="headline text-white mt-4"
            style={{ fontSize: 'clamp(2.4rem, 5.5vw, 4.5rem)' }}
          >
            What Our<br />Brides Say.
          </motion.h2>
        </div>

        {/* Quotes */}
        <div className="divide-y divide-white/8">
          {moments.map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.75, delay: i * 0.12, ease: [0.4, 0, 0.2, 1] }}
              className="py-10 sm:py-12 grid grid-cols-1 sm:grid-cols-[auto_1fr] gap-5 sm:gap-12 items-start"
            >
              <span className="label-text text-bronze/40 hidden sm:block pt-1">0{i + 1}</span>
              <div>
                <blockquote
                  className="font-display font-light italic text-white/85 leading-[1.4]"
                  style={{ fontSize: 'clamp(1.25rem, 2.8vw, 2rem)' }}
                >
                  {m.quote}
                </blockquote>
                <footer className="mt-5 flex items-center gap-3">
                  <span className="rule" />
                  <span className="label-text text-bronze/60">{m.name} — {m.occasion}</span>
                </footer>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats strip */}
        <motion.div
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
          viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-16 pt-10 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-8"
        >
          {[['40K+','Instagram Followers'],['10K+','Posts Shared'],['3','Locations'],['5+','Years of Trust']].map(([n, l]) => (
            <div key={l}>
              <p className="font-display font-light text-white leading-none"
                style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>{n}</p>
              <p className="label-text text-white/30 mt-2">{l}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
