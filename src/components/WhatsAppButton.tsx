import { motion } from 'framer-motion'
import WhatsAppIcon from './icons/WhatsAppIcon'
import { orderMessage, site } from '../lib/site'

export default function WhatsAppButton() {
  return (
    <motion.a
      href={site.whatsappLink(orderMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Order on WhatsApp"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="group fixed bottom-5 right-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_18px_40px_-14px_rgba(37,211,102,0.9)] transition-transform duration-300 hover:scale-105 md:bottom-8 md:right-8"
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 animate-pulse rounded-full ring-2 ring-[#25D366]/50"
      />
      <WhatsAppIcon className="relative h-7 w-7" />
      <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-full bg-ink px-3 py-1.5 text-xs text-warm opacity-0 transition-opacity duration-300 group-hover:opacity-100 md:block">
        Order on WhatsApp
      </span>
    </motion.a>
  )
}