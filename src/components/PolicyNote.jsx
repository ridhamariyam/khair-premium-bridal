import { motion } from 'framer-motion'
import { AlertCircle, Phone, Info } from 'lucide-react'

const policies = [
  {
    icon: Phone,
    title: 'Urgent Orders',
    body: 'For urgent orders, please call us directly if there is no reply on WhatsApp. We prioritize urgent requests and will assist you as quickly as possible.',
    highlight: true,
  },
  {
    icon: Info,
    title: 'No Refund Policy',
    body: 'Please note that all rentals are final — we do not offer refunds once a booking is confirmed. We encourage you to verify all details before confirming.',
    highlight: false,
  },
]

export default function PolicyNote() {
  return (
    <section className="py-16 lg:py-20 bg-ivory relative">
      {/* Top rule */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-champagne-300/50 to-transparent" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
          viewport={{ once: true, margin: '-60px' }}
          className="text-center mb-10"
        >
          <span className="section-label">Important Information</span>
          <h2 className="font-display mt-3 text-2xl sm:text-3xl font-semibold text-espresso">
            Rental Policy & Guidelines
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-5">
          {policies.map((policy, i) => (
            <motion.div
              key={policy.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.12, ease: [0.4, 0, 0.2, 1] }}
              viewport={{ once: true }}
              className={`rounded-[2px] p-6 flex gap-4 ${
                policy.highlight
                  ? 'bg-champagne-100/60 border border-champagne-300/50'
                  : 'bg-blush-50/60 border border-blush-200/50'
              }`}
            >
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                  policy.highlight ? 'bg-champagne-200' : 'bg-blush-200/60'
                }`}
              >
                <policy.icon
                  size={18}
                  strokeWidth={1.5}
                  className={policy.highlight ? 'text-champagne-700' : 'text-maroon-400'}
                />
              </div>
              <div>
                <h3 className="font-sans text-sm font-semibold text-espresso tracking-wide mb-1.5">
                  {policy.title}
                </h3>
                <p className="font-serif text-sm text-espresso/65 leading-relaxed">
                  {policy.body}
                </p>
                {policy.highlight && (
                  <a
                    href="tel:+918891319922"
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-sans font-medium tracking-wider uppercase text-champagne-600 hover:text-champagne-700 transition-colors"
                  >
                    <Phone size={11} strokeWidth={2} />
                    Call +91 88913 19922
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Elegant note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-8 flex items-start gap-3 bg-white border border-champagne-200/40 rounded-[2px] p-5"
        >
          <AlertCircle size={16} strokeWidth={1.5} className="text-champagne-500 flex-shrink-0 mt-0.5" />
          <p className="font-serif text-sm text-espresso/60 leading-relaxed">
            We are committed to providing the best service possible. If you have any concerns
            or special requirements, please reach out to us before confirming your booking so
            we can accommodate your needs gracefully.
          </p>
        </motion.div>
      </div>

      {/* Bottom rule */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-champagne-300/50 to-transparent" />
    </section>
  )
}
