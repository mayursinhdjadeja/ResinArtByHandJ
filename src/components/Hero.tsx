import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import WhatsAppIcon from './icons/WhatsAppIcon'
import Botanical from './Botanical'
import { orderMessage, site } from '../lib/site'
import { easeOutExpo } from '../lib/motion'

const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0 },
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative scroll-mt-24 overflow-hidden bg-warm pb-20 pt-10 md:pb-28 md:pt-16"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-dusty/20 blur-3xl md:h-96 md:w-96" />
        <div className="absolute -right-16 bottom-0 h-64 w-64 rounded-full bg-pistachio/30 blur-3xl md:h-80 md:w-80" />
        <div className="absolute right-1/4 top-0 h-48 w-48 rounded-full bg-butter/25 blur-3xl" />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 md:px-8 lg:grid-cols-12 lg:gap-10">
        <motion.div
          className="lg:col-span-6"
          initial="hidden"
          animate="show"
          transition={{ staggerChildren: 0.12, delayChildren: 0.05 }}
        >
          <motion.span
            variants={fadeUp}
            transition={{ duration: 0.7, ease: easeOutExpo }}
            className="inline-flex items-center gap-2 rounded-full border border-cocoa/15 bg-warm/70 px-4 py-1.5 text-[10px] uppercase tracking-[0.28em] text-taupe"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-dusty" />
            Handmade &middot; Eternal &middot; Yours
          </motion.span>

          <motion.h1
            variants={fadeUp}
            transition={{ duration: 0.9, ease: easeOutExpo }}
            className="mt-6 font-display text-[2.6rem] leading-[1.04] tracking-tight text-ink sm:text-5xl xl:text-[4.3rem]"
          >
            Preserve your
            <br />
            <span className="font-serif italic text-dusty">precious</span> memories
            <br />
            <span className="relative inline-block">
              forever
              <svg
                className="absolute -bottom-2 left-0 h-2.5 w-full text-butter"
                viewBox="0 0 200 12"
                preserveAspectRatio="none"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M2 8c40-6 80-6 120-2s48 2 76-2"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.9, ease: easeOutExpo }}
            className="mt-7 max-w-md text-base leading-relaxed text-taupe md:text-lg"
          >
            Wedding flowers, a baby&rsquo;s first keepsake, a photograph you never want to lose — we
            encase them in crystal-clear resin, by hand, one piece at a time.
          </motion.p>

          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.9, ease: easeOutExpo }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href={site.whatsappLink(orderMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 rounded-full bg-ink px-6 py-3.5 text-sm font-medium text-warm transition-colors duration-300 hover:bg-cocoa"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Order on WhatsApp
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href="#gallery"
              className="inline-flex items-center gap-2 rounded-full border border-cocoa/25 px-6 py-3.5 text-sm font-medium text-ink transition-colors duration-300 hover:border-cocoa/60 hover:bg-pearl"
            >
              View the gallery
            </a>
          </motion.div>

          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.9, ease: easeOutExpo }}
            className="mt-7 text-xs uppercase tracking-[0.18em] text-taupe/80"
          >
            Free consultation &nbsp;&middot;&nbsp; Pan-India delivery
          </motion.p>
        </motion.div>

        <div className="relative lg:col-span-6">
          <div className="relative mx-auto max-w-md lg:max-w-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.1, ease: easeOutExpo, delay: 0.15 }}
              className="relative overflow-hidden rounded-[7rem_1.5rem_7rem_1.5rem] border border-white shadow-[0_40px_80px_-40px_rgba(113,89,78,0.55)]"
            >
              <img
                src="/images/1.jpeg"
                alt="Resin art piece preserving real flowers in a crystal-clear finish"
                width={900}
                height={1100}
                className="h-[24rem] w-full object-cover md:h-[34rem]"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: easeOutExpo, delay: 0.45 }}
              className="absolute -bottom-8 -left-4 hidden w-36 overflow-hidden rounded-2xl border-[5px] border-warm shadow-xl sm:block sm:w-44"
            >
              <img
                src="/images/8.jpeg"
                alt="Close-up of dried flowers suspended in resin"
                width={360}
                height={360}
                className="h-36 w-full object-cover sm:h-44"
              />
            </motion.div>

            <div className="absolute -left-6 top-4 hidden h-24 w-24 items-center justify-center rounded-full bg-warm/90 shadow-lg backdrop-blur sm:flex md:-left-10">
              <svg
                viewBox="0 0 100 100"
                className="h-20 w-20 animate-[spin_22s_linear_infinite] text-cocoa/70"
                aria-hidden="true"
              >
                <defs>
                  <path
                    id="hero-badge-path"
                    d="M50,50 m-34,0 a34,34 0 1,1 68,0 a34,34 0 1,1 -68,0"
                  />
                </defs>
                <text className="fill-current text-[9px] uppercase tracking-[0.3em]">
                  <textPath href="#hero-badge-path">
                    Handmade &middot; Eternal &middot; Preserved &middot;
                  </textPath>
                </text>
              </svg>
              <span className="absolute font-display text-lg text-dusty" aria-hidden="true">
                &#9825;
              </span>
            </div>

            <Botanical className="absolute -right-6 bottom-16 hidden h-52 w-24 text-cocoa/15 lg:block" />
          </div>
        </div>
      </div>
    </section>
  )
}