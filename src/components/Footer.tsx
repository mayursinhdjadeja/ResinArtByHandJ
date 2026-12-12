import { Instagram, Mail, Phone } from 'lucide-react'
import WhatsAppIcon from './icons/WhatsAppIcon'
import { orderMessage, site } from '../lib/site'

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Collections', href: '#collections' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
]

const collections = [
  'Varmala Preservation',
  'Baby Memory Box',
  'Floral Jewellery',
  'Custom Keychains',
  'Photo Encapsulation',
]

export default function Footer() {
  return (
    <footer className="border-t border-cocoa/10 bg-pearl pt-16 pb-8">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-10 w-10 overflow-hidden rounded-full bg-warm ring-1 ring-cocoa/15">
                <img
                  src="/images/logo.jpeg"
                  alt=""
                  width={80}
                  height={80}
                  loading="lazy"
                  className="h-full w-full object-cover"
                  onError={(event) => {
                    event.currentTarget.style.opacity = '0'
                  }}
                />
              </span>
              <span className="font-display text-lg leading-tight text-ink">
                Resin Art <span className="font-serif italic text-dusty">by</span> H &amp; J
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-taupe">
              Preserving memories, one drop of resin at a time. Handmade with love in India.
            </p>
          </div>

          <div>
            <h3 className="text-[10px] uppercase tracking-[0.28em] text-taupe">Quick links</h3>
            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-cocoa/80 transition-colors hover:text-ink"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[10px] uppercase tracking-[0.28em] text-taupe">Collections</h3>
            <ul className="mt-4 space-y-2.5">
              {collections.map((collection) => (
                <li key={collection} className="text-sm text-cocoa/80">
                  {collection}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[10px] uppercase tracking-[0.28em] text-taupe">Connect</h3>
            <div className="mt-4 flex gap-3">
              <a
                href={site.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-cocoa/15 text-cocoa transition-colors hover:border-dusty hover:text-dusty"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={site.whatsappLink(orderMessage)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-cocoa/15 text-cocoa transition-colors hover:border-dusty hover:text-dusty"
              >
                <WhatsAppIcon className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${site.email}`}
                aria-label="Email"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-cocoa/15 text-cocoa transition-colors hover:border-dusty hover:text-dusty"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>

            <a
              href={site.phoneHref}
              className="mt-4 inline-flex items-center gap-2 text-sm text-cocoa/80 transition-colors hover:text-ink"
            >
              <Phone className="h-3.5 w-3.5" />
              {site.phoneDisplay}
            </a>
            <a
              href={`mailto:${site.email}`}
              className="mt-2 block break-all text-sm text-cocoa/80 transition-colors hover:text-ink"
            >
              {site.email}
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-cocoa/10 pt-6 text-xs text-taupe sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} {site.brand}. All memories revered.</p>
          <p>
            Made with <span aria-hidden="true">&#10047;</span> for resin art lovers.
          </p>
        </div>

        <div className="mt-6 flex flex-col gap-2 border-t border-cocoa/10 pt-5 text-[11px] text-taupe/90 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-5">
          <span className="font-medium text-cocoa/80">
            Developed by {site.developer.name}
          </span>
          <a
            href={`mailto:${site.developer.email}`}
            className="transition-colors hover:text-ink"
          >
            {site.developer.email}
          </a>
          <a
            href={site.developer.phoneHref}
            className="transition-colors hover:text-ink"
          >
            {site.developer.phoneDisplay}
          </a>
          <a
            href={site.developer.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-ink"
          >
            {site.developer.instagramHandle}
          </a>
        </div>
      </div>
    </footer>
  )
}