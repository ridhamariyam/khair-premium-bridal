import Navbar          from './components/Navbar'
import Hero            from './components/Hero'
import Story           from './components/Story'
import Collage         from './components/Collage'
import Featured        from './components/Featured'
import Moments         from './components/Moments'
import Locations       from './components/Locations'
import FinalCTA        from './components/FinalCTA'
import Footer          from './components/Footer'
import FloatingWhatsApp from './components/FloatingWhatsApp'

export default function App() {
  return (
    <div className="bg-paper">
      <Navbar />
      <main>
        <Hero />        {/* 670785133 — bride veil  */}
        <Story />       {/* 684529430 — bride window */}
        <Collage />     {/* 670955778 + 685023952 + 685997981 */}
        <Featured />    {/* typography only, no photos */}
        <Moments />     {/* dark section, no photos */}
        <Locations />
        <FinalCTA />    {/* 689303276 — seated bride */}
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  )
}
