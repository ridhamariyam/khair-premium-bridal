import { Instagram, MessageCircle, Phone } from 'lucide-react'
import logo from '../images/transparent_icon.png'

export default function Footer() {
  return (
    <footer className="bg-paper border-t border-bronze-pale">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 py-12 sm:py-14">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 sm:gap-8 pb-10 border-b border-bronze-pale">

          {/* Brand */}
          <div>
            <img src={logo} alt="Brides of Khair" className="h-8 w-auto mb-4" />
            <p className="font-sans font-light text-stone text-sm leading-relaxed">
              Premium bridal jewelry &amp; outfit rentals across Northern Kerala.
            </p>
          </div>

          {/* Quick */}
          <div>
            <p className="label-text text-bronze mb-5">Quick Links</p>
            <div className="flex flex-col gap-3">
              {[['#story','Our Story'],['#gallery','Gallery'],['#looks','Featured Looks'],['#book','Book Now']].map(([h,l]) => (
                <a key={h} href={h}
                  className="font-sans font-light text-stone text-sm hover:text-ink transition-colors duration-200">
                  {l}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <p className="label-text text-bronze mb-5">Contact</p>
            <div className="flex flex-col gap-3">
              <a href="https://www.instagram.com/brides_of_khair" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2.5 font-sans font-light text-stone text-sm hover:text-ink transition-colors duration-200">
                <Instagram size={14} strokeWidth={1.75} />
                @brides_of_khair
              </a>
              <a href="https://wa.me/918891319922" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2.5 font-sans font-light text-stone text-sm hover:text-ink transition-colors duration-200">
                <MessageCircle size={14} strokeWidth={1.75} />
                WhatsApp Us
              </a>
              <a href="tel:+918891319922"
                className="flex items-center gap-2.5 font-sans font-light text-stone text-sm hover:text-ink transition-colors duration-200">
                <Phone size={14} strokeWidth={1.75} />
                +91 88913 19922
              </a>
            </div>
            <div className="mt-6">
              <p className="label-text text-stone/50 text-[0.58rem]">
                Trikaripur · Payangadi · Thaliparamba
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between flex-wrap gap-3 pt-7">
          <p className="font-sans font-light text-stone/50 text-xs">
            © {new Date().getFullYear()} Brides of Khair · All rights reserved
          </p>
          <p className="font-sans font-light text-stone/40 text-xs">
            No Refund Policy · For urgent orders, please call
          </p>
        </div>
      </div>
    </footer>
  )
}
