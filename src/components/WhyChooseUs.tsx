import Reveal from './Reveal'
import Botanical from './Botanical'

const reasons = [
  {
    numeral: '01',
    title: '100% handmade',
    text: 'Every piece is poured, set and finished by hand in our studio — never mass-produced, never outsourced.',
  },
  {
    numeral: '02',
    title: 'Non-yellowing resin',
    text: 'We work with high-grade resin that stays crystal clear, so your flowers and photographs keep their colour.',
  },
  {
    numeral: '03',
    title: 'Real flowers, real keepsakes',
    text: 'Genuine dried blooms and your own personal keepsakes — no artificial substitutes, ever.',
  },
  {
    numeral: '04',
    title: 'Careful, safe delivery',
    text: 'Each order is packed with protective layers and shipped across India with care.',
  },
]

export default function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden bg-champagne/25 py-20 md:py-28">
      <Botanical className="pointer-events-none absolute -right-8 top-10 h-72 w-32 text-cocoa/10" />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <span className="text-[10px] uppercase tracking-[0.32em] text-taupe">Why us</span>
            <h2 className="mt-4 font-display text-3xl leading-tight text-ink sm:text-4xl md:text-5xl">
              Why hearts <span className="font-serif italic text-dusty">choose us</span>
            </h2>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-taupe md:text-base">
              There is no shortcut to a piece that lasts a lifetime. These are the things we refuse
              to compromise on.
            </p>
          </div>
        </Reveal>

        <div className="lg:col-span-7">
          <div className="divide-y divide-cocoa/15 border-t border-cocoa/15">
            {reasons.map((reason, index) => (
              <Reveal key={reason.numeral} delay={index * 0.06}>
                <div className="flex gap-5 py-7">
                  <span className="w-10 shrink-0 font-display text-xl text-dusty">
                    {reason.numeral}
                  </span>
                  <div>
                    <h3 className="font-display text-xl text-ink md:text-2xl">{reason.title}</h3>
                    <p className="mt-2 max-w-lg text-sm leading-relaxed text-taupe">
                      {reason.text}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}