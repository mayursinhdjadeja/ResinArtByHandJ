import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import type { GalleryImage } from '../data/gallery'
import { easeOutExpo } from '../lib/motion'

type LightboxProps = {
  images: GalleryImage[]
  index: number
  onClose: () => void
  onNavigate: (direction: 1 | -1) => void
}

export default function Lightbox({ images, index, onClose, onNavigate }: LightboxProps) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowRight') onNavigate(1)
      if (event.key === 'ArrowLeft') onNavigate(-1)
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [onClose, onNavigate])

  const image = images[index]
  if (!image) return null

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`Image viewer — ${image.alt}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={onClose}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/95 p-4 backdrop-blur-sm sm:p-8"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close image viewer"
        className="absolute right-4 top-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-warm/10 text-warm transition-colors hover:bg-warm/20 sm:right-6 sm:top-6"
      >
        <X className="h-5 w-5" />
      </button>

      <button
        type="button"
        aria-label="Previous image"
        onClick={(event) => {
          event.stopPropagation()
          onNavigate(-1)
        }}
        className="absolute left-2 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-warm/10 text-warm transition-colors hover:bg-warm/20 sm:left-6"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>

      <button
        type="button"
        aria-label="Next image"
        onClick={(event) => {
          event.stopPropagation()
          onNavigate(1)
        }}
        className="absolute right-2 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-warm/10 text-warm transition-colors hover:bg-warm/20 sm:right-6"
      >
        <ChevronRight className="h-6 w-6" />
      </button>

      <motion.figure
        key={image.src}
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.35, ease: easeOutExpo }}
        className="flex max-h-full w-full max-w-4xl flex-col items-center"
        onClick={(event) => event.stopPropagation()}
      >
        <img
          src={image.src}
          alt={image.alt}
          className="max-h-[76vh] w-auto max-w-full rounded-lg object-contain shadow-2xl"
        />
        <figcaption className="mt-5 flex w-full items-center justify-between gap-4 text-xs text-warm/70">
          <span className="text-left">{image.alt}</span>
          <span className="shrink-0 tabular-nums">
            {index + 1} / {images.length}
          </span>
        </figcaption>
      </motion.figure>
    </motion.div>
  )
}