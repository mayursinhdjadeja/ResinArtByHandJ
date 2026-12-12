import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import WhatsAppIcon from './icons/WhatsAppIcon'
import { orderMessage, site } from '../lib/site'
import { easeOutExpo } from '../lib/motion'

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Collections', href: '#collections' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'border-b border-cocoa/10 bg-warm/90 py-2 shadow-[0_10px_34px_-28px_rgba(61,47,41,0.9)] backdrop-blur-xl'
          : 'border-b border-transparent bg-warm/70 py-4 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 md:px-8">
        <a href="#home" className="flex items-center gap-3" aria-label={`${site.brand} — home`}>
          <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full bg-pearl ring-1 ring-cocoa/15 md:h-12 md:w-12">
            <img
              src="/images/logo.jpeg"
              alt=""
              width={96}
              height={96}
              className="h-full w-full object-cover"
              onError={(event) => {
                event.currentTarget.style.opacity = '0'
              }}
            />
          </span>
          <span className="leading-none">
            <span className="block font-display text-base tracking-tight text-ink md:text-xl">
              Resin Art <span className="font-serif italic text-dusty">by</span> H &amp; J
            </span>
            <span className="mt-1.5 block text-[9px] uppercase tracking-[0.3em] text-taupe md:text-[10px]">
              Memory preservation studio
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group relative py-2 text-sm font-medium text-cocoa/80 transition-colors hover:text-ink"
            >
              {item.label}
              <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-dusty transition-transform duration-300 group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={site.whatsappLink(orderMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-warm transition-colors duration-300 hover:bg-cocoa lg:inline-flex"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Order Now
          </a>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-cocoa/15 text-ink transition-colors hover:bg-pearl lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id="mobile-menu"
            key="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: easeOutExpo }}
            className="overflow-hidden border-t border-cocoa/10 bg-warm/95 backdrop-blur-xl lg:hidden"
          >
            <nav className="mx-auto flex max-w-7xl flex-col px-5 py-4 md:px-8" aria-label="Mobile">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="border-b border-cocoa/5 py-3.5 font-display text-lg text-ink transition-colors last:border-0 hover:text-dusty"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={site.whatsappLink(orderMessage)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-medium text-warm"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Order on WhatsApp
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}