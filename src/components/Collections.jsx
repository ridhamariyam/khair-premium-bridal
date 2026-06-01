import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import imgJewelry   from '../images/670955778_18175270504398815_8300335163866304431_n.jpg'
import imgBrideVeil from '../images/670785133_18175270525398815_3904157685930715862_n.jpg'
import imgPinkLook  from '../images/685997981_18176844901398815_6395334740092020500_n.jpg'

const ease = [0.4,0,0.2,1]

const cards = [
  { img: imgJewelry,   pos:'center', tag:'Jewelry',   title:'Bridal Jewelry Sets',    desc:'Complete sets — necklaces, maang tikka, earrings & bangles.' },
  { img: imgBrideVeil, pos:'top',    tag:'Outfits',   title:'Bridal Outfits',          desc:'Sarees, lehengas & traditional Kerala attire.' },
  { img: imgPinkLook,  pos:'top',    tag:'Occasions', title:'Engagement & Reception',  desc:'Curated looks for every ceremony & celebration.' },
]

function Card({ c, i, wide = false }) {
  return (
    <motion.a href="https://wa.me/918891319922" target="_blank" rel="noopener noreferrer"
      initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }}
      transition={{ duration:0.55, delay:i*0.09, ease }}
      viewport={{ once:true, margin:'-30px' }}
      className={`group relative overflow-hidden bg-lift block ${wide ? 'sm:flex' : ''}`}
      style={{ textDecoration:'none' }}>

      {/* Photo */}
      <div className={`relative overflow-hidden flex-shrink-0 photo-wrap ${wide ? 'sm:w-[45%] aspect-[4/3] sm:aspect-auto' : 'aspect-[4/3]'}`}
        style={wide ? { minHeight:0 } : {}}>
        <img src={c.img} alt={c.title} className="w-full h-full object-cover" style={{ objectPosition: c.pos }} />
        {/* Dark film grain look */}
        <div className="absolute inset-0 bg-crimson/10 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-lift/80 via-transparent to-transparent" />
        {/* Tag */}
        <span className="absolute top-4 left-4 label text-gold bg-bg/75 backdrop-blur-sm px-3 py-1 rounded-full border border-gold/20">
          {c.tag}
        </span>
      </div>

      {/* Text */}
      <div className={`p-6 flex flex-col justify-center ${wide ? 'sm:flex-1' : ''}`}>
        <h3 className="font-display font-black text-cream text-xl leading-snug group-hover:text-gold transition-colors duration-300">
          {c.title}
        </h3>
        <p className="font-serif text-cream/45 text-[0.97rem] mt-2 leading-relaxed">{c.desc}</p>
        <span className="inline-flex items-center gap-1 label text-gold mt-5 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-1 group-hover:translate-y-0">
          Enquire <ArrowUpRight size={11} strokeWidth={3} />
        </span>
      </div>
    </motion.a>
  )
}

export default function Collections() {
  return (
    <section id="collections" className="bg-surface py-20 sm:py-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12">

        {/* Heading */}
        <motion.div initial={{ opacity:0, y:16 }} whileInView={{ opacity:1, y:0 }}
          transition={{ duration:0.55, ease }} viewport={{ once:true, margin:'-40px' }}
          className="flex items-end justify-between mb-10 flex-wrap gap-4">
          <div>
            <p className="label text-gold mb-3">Collections</p>
            <h2 className="font-display font-black text-cream leading-tight tracking-[-0.02em]"
              style={{ fontSize:'clamp(2rem, 4vw, 2.8rem)' }}>
              What We Offer
            </h2>
          </div>
          <p className="font-serif italic text-cream/40 text-lg max-w-xs text-right hidden sm:block">
            Premium bridal rentals across Kerala
          </p>
        </motion.div>

        {/* Wide card — jewelry (full row) */}
        <div className="mb-4">
          <Card c={cards[0]} i={0} wide />
        </div>

        {/* Two portrait cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {cards.slice(1).map((c, i) => <Card key={c.title} c={c} i={i+1} />)}
        </div>
      </div>
    </section>
  )
}
