import { motion } from 'framer-motion'

const stats = [
  { value: '40.8K+', label: 'Instagram' },
  { value: '10K+',   label: 'Posts'     },
  { value: '3',      label: 'Stores'    },
  { value: '100%',   label: 'Premium'   },
]

export default function TrustStrip() {
  return (
    <div className="bg-bg border-y border-gold/10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 py-5">
        <div className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-gold/8">
          {stats.map((s, i) => (
            <motion.div key={s.label}
              initial={{ opacity:0, y:8 }} whileInView={{ opacity:1, y:0 }}
              transition={{ duration:0.4, delay:i*0.06 }} viewport={{ once:true }}
              className="flex flex-col items-center text-center py-4 px-3">
              <span className="font-display font-black text-gold"
                style={{ fontSize: 'clamp(1.4rem, 3vw, 2rem)', lineHeight:1 }}>
                {s.value}
              </span>
              <span className="label text-cream/28 mt-2">{s.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
