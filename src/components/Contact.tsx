import type { ReactNode } from 'react'
import { ArrowUpRight, Instagram, Mail, Phone } from 'lucide-react'
import Reveal from './Reveal'
import WhatsAppIcon from './icons/WhatsAppIcon'
import { orderMessage, site } from '../lib/site'

type ContactItem = {
  label: string
  value: string
  href: string
  icon: ReactNode
  external?: boolean
}

const contacts: ContactItem[] = [
  {
    label: 'WhatsApp',
    value: site.phoneDisplay,
    href: site.whatsappLink(orderMessage),
    icon: <WhatsAppIcon className="h-5 w-5" />,
    external: true,
  },
  {
    label: 'Phone',
    value: site.phoneDisplay,
    href: site.phoneHref,
    icon: <Phone className="h-5 w-5" />,
  },
  {
    label: 'Email',
    value: site.email,
    href: `mailto:${site.email}`,
    icon: <Mail className="h-5 w-5" />,
  },
  {
    label: 'Instagram',
    value: site.instagramHandle,
    href: site.instagramUrl,
    icon: <Instagram className="h-5 w-5" />,
    external: true,
  },
]

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 bg-warm py-20 md:py-28">
      <div className="mx-auto max-w-5xl px-5 md:px-8">
        <Reveal className="text-center">
          <span className="text-[10px] uppercase tracking-[0.32em] text-taupe">
            Let&rsquo;s bring your memory to life
          </span>
          <h2 className="mt-4 font-display text-3xl leading-tight text-ink sm:text-4xl md:text-5xl">
            Start your <span className="font-serif italic text-dusty">bespoke</span> resin art
            journey
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-taupe">
            Share your idea, your flowers or your photograph — we will guide you through design,
            pricing and delivery. The quickest reply is always on WhatsApp.
          </p>
        </Reveal>

        <Reveal className="mt-12" delay={0.05}>
          <div className="divide-y divide-cocoa/10 border-y border-cocoa/10">
            {contacts.map((contact) => (
              <a
                key={contact.label}
                href={contact.href}
                {...(contact.external
                  ? { target: '_blank', rel: 'noopener noreferrer' }
                  : {})}
                className="group flex items-center justify-between gap-4 py-5 transition-colors duration-300 hover:bg-pearl/60"
              >
                <span className="flex min-w-0 items-center gap-4">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-cocoa/15 text-cocoa transition-colors duration-300 group-hover:border-dusty group-hover:text-dusty">
                    {contact.icon}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[10px] uppercase tracking-[0.24em] text-taupe">
                      {contact.label}
                    </span>
                    <span className="block truncate text-sm font-medium text-ink sm:text-base">
                      {contact.value}
                    </span>
                  </span>
                </span>
                <ArrowUpRight className="h-5 w-5 shrink-0 text-taupe transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-dusty" />
              </a>
            ))}
          </div>
        </Reveal>

        <Reveal className="mt-12 flex flex-wrap items-center justify-center gap-4" delay={0.1}>
          <a
            href={site.whatsappLink(orderMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 rounded-full bg-ink px-7 py-3.5 text-sm font-medium text-warm transition-colors duration-300 hover:bg-cocoa"
          >
            <WhatsAppIcon className="h-4 w-4" />
            WhatsApp us now
          </a>
          <a
            href={site.phoneHref}
            className="inline-flex items-center gap-2.5 rounded-full border border-cocoa/25 px-7 py-3.5 text-sm font-medium text-ink transition-colors duration-300 hover:border-cocoa/60 hover:bg-pearl"
          >
            <Phone className="h-4 w-4" />
            Call us
          </a>
        </Reveal>

        <Reveal className="mt-8 text-center" delay={0.15}>
          <p className="text-xs uppercase tracking-[0.18em] text-taupe/80">
            Free consultation &nbsp;&middot;&nbsp; Response within 2 hours
          </p>
        </Reveal>
      </div>
    </section>
  )
}