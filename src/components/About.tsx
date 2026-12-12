import Reveal from './Reveal'
import Botanical from './Botanical'
import { site } from '../lib/site'

const pillars = [
  {
    numeral: 'I',
    title: 'What is resin art?',
    text: 'Resin is a two-part liquid that cures into a crystal-clear, glass-like finish. We use it to encase real flowers, photographs and keepsakes so they stay exactly as they are — no fading, no damage.',
  },
  {
    numeral: 'II',
    title: 'Our mission',
    text: 'To turn every precious memory into a timeless heirloom — helping families preserve weddings, first baby moments and milestones in the most beautiful way we know how.',
  },
  {
    numeral: 'III',
    title: 'Our vision',
    text: 'To become India\u2019s most loved resin art studio, where every home holds at least one piece of preserved love, made by H & J.',
  },
]

export default function About() {
  return (
    <section id="about" className="relative scroll-mt-24 overflow-hidden bg-pearl py-20 md:py-28">
      <Botanical className="pointer-events-none absolute -left-10 top-16 h-72 w-32 text-cocoa/10" />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="max-w-3xl">
          <span className="text-[10px] uppercase tracking-[0.32em] text-taupe">Our story</span>
          <h2 className="mt-4 font-display text-3xl leading-tight text-ink sm:text-4xl md:text-5xl">
            Resin Art <span className="font-serif italic text-dusty">by</span> H and J
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-taupe md:text-lg">
            Preserving emotions, one pour at a time. A small studio built on patience, precision and
            the belief that some things deserve to stay exactly as they are.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-14 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5" delay={0.05}>
            <div className="relative">
              <div className="overflow-hidden rounded-[1.5rem_6rem_1.5rem_6rem] border border-cocoa/10 bg-warm shadow-[0_30px_60px_-40px_rgba(113,89,78,0.6)]">
                <img
                  src="/images/owner.jpeg"
                  alt={`${site.founder}, founder and resin artist`}
                  width={720}
                  height={880}
                  loading="lazy"
                  className="h-[26rem] w-full object-cover md:h-[30rem]"
                />
              </div>
              <div className="relative -mt-10 ml-4 mr-4 rounded-2xl border border-cocoa/10 bg-warm/95 p-5 shadow-lg backdrop-blur sm:ml-8 sm:mr-8">
                <p className="font-display text-lg text-ink">{site.founder}</p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.24em] text-taupe">
                  Founder &amp; Resin Artist
                </p>
                <p className="mt-3 text-sm italic leading-relaxed text-cocoa/80">
                  &ldquo;Every piece we create is a story we protect — with love, patience and
                  high-quality resin.&rdquo;
                </p>
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <p className="font-serif text-xl leading-relaxed text-cocoa md:text-2xl">
                H &amp; J began with a single bouquet that nobody wanted to throw away.
              </p>
              <p className="mt-5 text-base leading-relaxed text-taupe">
                What started as a way to keep one wedding garland from wilting has grown into a
                studio that preserves the small, irreplaceable things — first haircuts, hospital
                bands, letters, petals from a garden that no longer exists. Each order is poured,
                set and finished by hand, never mass-produced.
              </p>
            </Reveal>

            <Reveal delay={0.15} className="mt-10">
              <div className="divide-y divide-cocoa/10 border-t border-cocoa/10">
                {pillars.map((pillar) => (
                  <div key={pillar.numeral} className="flex gap-5 py-6">
                    <span className="mt-1 w-8 shrink-0 font-display text-lg text-dusty">
                      {pillar.numeral}
                    </span>
                    <div>
                      <h3 className="font-display text-lg text-ink md:text-xl">{pillar.title}</h3>
                      <p className="mt-2 max-w-xl text-sm leading-relaxed text-taupe">
                        {pillar.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.2} className="mt-8">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-champagne/40 px-4 py-2 text-xs font-medium text-cocoa">
                  1+ years of preserving memories
                </span>
                <a
                  href="#contact"
                  className="text-sm font-medium text-cocoa underline decoration-dusty decoration-2 underline-offset-4 transition-colors hover:text-ink"
                >
                  Talk to H &amp; J directly
                </a>
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal className="mt-16 border-t border-cocoa/10 pt-6">
          <p className="text-sm text-taupe">
            Every resin piece is a lifetime partner to your memory — no fading, no ageing, just love.
          </p>
        </Reveal>
      </div>
    </section>
  )
}