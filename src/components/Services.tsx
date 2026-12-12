import { ArrowUpRight } from 'lucide-react'
import Reveal from './Reveal'
import { services } from '../data/services'
import { site } from '../lib/site'

const spans = [
  'md:col-span-7',
  'md:col-span-5',
  'md:col-span-5',
  'md:col-span-7',
  'md:col-span-6',
  'md:col-span-6',
]

const heights = [
  'h-72 md:h-96',
  'h-72 md:h-96',
  'h-64 md:h-80',
  'h-64 md:h-80',
  'h-60 md:h-72',
  'h-60 md:h-72',
]

export default function Services() {
  return (
    <section id="collections" className="relative scroll-mt-24 bg-warm py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <span className="text-[10px] uppercase tracking-[0.32em] text-taupe">
              What we create
            </span>
            <h2 className="mt-4 font-display text-3xl leading-tight text-ink sm:text-4xl md:text-5xl">
              Timeless <span className="font-serif italic text-dusty">resin</span> keepsakes
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-taupe">
            Six ways to hold on to something. Every collection can be customised to your flowers,
            your photographs and your story.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-12">
          {services.map((service, index) => (
            <Reveal
              key={service.id}
              className={spans[index]}
              delay={(index % 3) * 0.07}
            >
              <a
                href={site.whatsappLink(
                  `Hello! I am interested in ${service.title}. Please share the details.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="group block"
              >
                <div className="relative overflow-hidden rounded-[1.25rem] bg-pearl">
                  <img
                    src={service.image}
                    alt={service.alt}
                    loading="lazy"
                    width={900}
                    height={700}
                    className={`w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-105 ${heights[index]}`}
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-warm/90 px-3 py-1 text-[9px] uppercase tracking-[0.22em] text-cocoa backdrop-blur">
                    {service.tag}
                  </span>
                  <span className="absolute right-4 top-4 font-display text-sm text-warm/90 drop-shadow">
                    {service.index}
                  </span>
                </div>

                <div className="mt-5 flex items-start justify-between gap-5">
                  <div>
                    <h3 className="font-display text-xl text-ink md:text-2xl">{service.title}</h3>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-taupe">
                      {service.description}
                    </p>
                  </div>
                  <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-dusty transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}