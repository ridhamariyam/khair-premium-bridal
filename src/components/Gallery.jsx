import { motion } from 'framer-motion'
import { Instagram } from 'lucide-react'
import imgA from '../images/689303276_18176845216398815_6556479882443599143_n.jpg' // seated bride — tall
import imgB from '../images/670785133_18175270525398815_3904157685930715862_n.jpg' // bride veil
import imgC from '../images/684529430_18176845276398815_7607040598443252886_n.jpg' // bride window
import imgD from '../images/685023952_18176845246398815_5590970143243185269_n.jpg' // mehndi hands
import imgE from '../images/685997981_18176844901398815_6395334740092020500_n.jpg' // pink jewelry

const ease = [0.4,0,0.2,1]

// Each item: src, label, colSpan, rowSpan (in a 3-col grid with 200px rows)
const photos = [
  { src:imgA, label:'Ivory & Gold',       col:'col-span-1', row:'row-span-2', pos:'top'    },
  { src:imgB, label:'Bridal Outfit',       col:'col-span-1', row:'row-span-1', pos:'top'    },
  { src:imgC, label:'Full Bridal Look',    col:'col-span-1', row:'row-span-1', pos:'top'    },
  { src:imgD, label:'Mehndi Detail',       col:'col-span-1', row:'row-span-1', pos:'center' },
  { src:imgE, label:'Gold Necklaces',      col:'col-span-1', row:'row-span-1', pos:'top'    },
]

export default function Gallery() {
  return (
    <section id="gallery" className="bg-bg py-20 sm:py-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12">

        {/* Heading */}
        <motion.div initial={{ opacity:0, y:16 }} whileInView={{ opacity:1, y:0 }}
          transition={{ duration:0.55, ease }} viewport={{ once:true, margin:'-40px' }}
          className="mb-10">
          <p className="label text-gold mb-3">Lookbook</p>
          <h2 className="font-display font-black text-cream leading-tight tracking-[-0.02em]"
            style={{ fontSize:'clamp(2rem, 4vw, 2.8rem)' }}>
            Bridal Gallery
          </h2>
        </motion.div>

        {/* Grid — 2 col mobile, 3 col sm+ */}
        <div className="grid grid-cols-2 sm:grid-cols-3 auto-rows-[190px] sm:auto-rows-[210px] gap-2.5">
          {photos.map((p, i) => (
            <motion.div key={p.label}
              initial={{ opacity:0, scale:0.97 }} whileInView={{ opacity:1, scale:1 }}
              transition={{ duration:0.5, delay:i*0.07, ease }}
              viewport={{ once:true, margin:'-30px' }}
              className={`relative overflow-hidden group cursor-pointer ${p.col} ${p.row}`}>

              <img src={p.src} alt={p.label}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                style={{ objectPosition: p.pos }} />

              {/* Crimson duotone tint */}
              <div className="absolute inset-0 bg-crimson/10 mix-blend-multiply" />

              {/* Bottom fade + label */}
              <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-bg/85 to-transparent" />
              <p className="absolute bottom-3 left-3 font-display font-bold text-cream text-sm leading-tight">
                {p.label}
              </p>

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-crimson/0 group-hover:bg-crimson/20 transition-colors duration-500 flex items-center justify-center">
                <div className="bg-bg/90 backdrop-blur-sm px-3 py-1.5 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Instagram size={12} className="text-gold" strokeWidth={2} />
                  <span className="label text-gold">View</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Instagram CTA */}
        <motion.div initial={{ opacity:0 }} whileInView={{ opacity:1 }}
          transition={{ duration:0.5, delay:0.2 }} viewport={{ once:true }}
          className="mt-7 flex items-center justify-between flex-wrap gap-4">
          <p className="font-serif italic text-cream/35 text-sm">10,000+ looks on Instagram</p>
          <a href="https://www.instagram.com/brides_of_khair" target="_blank" rel="noopener noreferrer"
            className="btn-ghost !py-2 !px-5 !text-[0.65rem]">
            <Instagram size={12} strokeWidth={2} />
            @brides_of_khair
          </a>
        </motion.div>
      </div>
    </section>
  )
}
