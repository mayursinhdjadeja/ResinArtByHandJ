import { useCallback, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import Reveal from './Reveal'
import Lightbox from './Lightbox'
import { gallery } from '../data/gallery'
import type { GalleryImage } from '../data/gallery'
import { site } from '../lib/site'

const ratioClasses: Record<GalleryImage['ratio'], string> = {
  tall: 'h-[20rem] sm:h-[24rem] md:h-[28rem]',
  square: 'h-56 sm:h-64 md:h-72',
  wide: 'h-40 sm:h-48 md:h-56',
}

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  const close = useCallback(() => setActiveIndex(null), [])

  const navigate = useCallback((direction: 1 | -1) => {
    setActiveIndex((current) =>
      current === null ? current : (current + direction + gallery.length) % gallery.length,
    )
  }, [])

  return (
    <section id="gallery" className="scroll-mt-24 bg-seaglass/20 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="max-w-2xl">
          <span className="text-[10px] uppercase tracking-[0.32em] text-taupe">Our soulful work</span>
          <h2 className="mt-4 font-display text-3xl leading-tight text-ink sm:text-4xl md:text-5xl">
            Recent <span className="font-serif italic text-dusty">resin art</span> gallery
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-taupe md:text-base">
            A selection of pieces that have already found their homes. Tap any image to view it
            full-size — then tell us which story you would like us to preserve.
          </p>
        </Reveal>

        <Reveal className="mt-12" delay={0.05}>
          <div className="columns-2 gap-4 md:columns-3 md:gap-6">
            {gallery.map((image, index) => (
              <button
                key={image.src}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`View larger image: ${image.alt}`}
                className="group mb-4 block w-full break-inside-avoid overflow-hidden rounded-xl bg-pearl md:mb-6"
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  width={800}
                  height={1000}
                  className={`w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${ratioClasses[image.ratio]}`}
                />
              </button>
            ))}
          </div>
        </Reveal>

        <Reveal className="mt-12 text-center" delay={0.05}>
          <a
            href={site.whatsappLink(
              'Hello! I loved your gallery and would like to order a custom piece.',
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-sm font-medium text-warm transition-colors duration-300 hover:bg-cocoa"
          >
            Customise your own memory
          </a>
        </Reveal>
      </div>

      <AnimatePresence>
        {activeIndex !== null && (
          <Lightbox
            images={gallery}
            index={activeIndex}
            onClose={close}
            onNavigate={navigate}
          />
        )}
      </AnimatePresence>
    </section>
  )
}