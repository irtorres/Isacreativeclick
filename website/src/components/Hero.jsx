import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { Reveal } from './motion'

const artifacts = [
  { label: 'Safety Video — Confined Space', tint: 'from-hivis to-ember', depth: 40, x: '0%', y: '2%', w: '46%' },
  { label: 'Fleet Wrap Spec — Rear Loader', tint: 'from-ember to-rust', depth: 110, x: '50%', y: '14%', w: '46%' },
  { label: 'Resident Notice — Spring', tint: 'from-steel to-deepsteel', depth: 20, x: '4%', y: '46%', w: '46%' },
  { label: 'Brand Guidelines — Vol. 1', tint: 'from-oxide to-nightyard', depth: 140, x: '52%', y: '58%', w: '46%' },
]

export default function Hero() {
  const reduced = useReducedMotion()
  const { scrollY } = useScroll()
  const bgY = useTransform(scrollY, [0, 900], [0, 220])
  const copyY = useTransform(scrollY, [0, 900], [0, 90])

  return (
    <section id="top" className="relative min-h-[90vh] overflow-hidden bg-nightyard pt-[60px] md:pt-[72px]">
      <motion.div
        aria-hidden
        style={reduced ? undefined : { y: bgY }}
        className="brand-gradient absolute inset-x-0 -top-[20%] h-[140%] opacity-[0.22]"
      />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-nightyard/40 via-transparent to-nightyard" />

      <div className="relative mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-16 px-6 py-20 lg:grid-cols-[55fr_45fr] lg:py-28">
        <motion.div style={reduced ? undefined : { y: copyY }}>
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-hivis/40 bg-hivis/10 px-4 py-2 text-xs font-semibold tracking-wide text-hivis uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-hivis" />
              15+ Years in Waste &amp; Environmental Services
            </span>
          </Reveal>

          <Reveal delay={0.06}>
            <h1 className="mt-8 font-serif text-[clamp(2.25rem,6vw,3rem)] leading-[1.1] text-white">
              Your Operation Runs Better Than It Looks.{' '}
              <span className="gradient-text">Let&apos;s Fix That.</span>
            </h1>
          </Reveal>

          <Reveal delay={0.12}>
            <p className="mt-6 max-w-xl text-[17px] leading-[1.6] text-lightgray/80 md:text-lg">
              Safety video, brand guidelines, website and UX, wall graphics, vehicle wraps, and
              municipal resident communications — built by one creative director who already knows
              your route book, your approval chain, and your renewal calendar.
            </p>
          </Reveal>

          <Reveal delay={0.18}>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a
                href="#contact"
                className="rounded-lg bg-hivis px-8 py-4 text-center text-base font-semibold text-nightyard transition-all duration-[220ms] hover:-translate-y-px hover:shadow-[0_6px_16px_rgba(245,165,36,0.45)] active:scale-[0.98]"
              >
                Book a Consultation
              </a>
              <a
                href="#work"
                className="rounded-lg border-2 border-steel px-8 py-4 text-center text-base font-semibold text-lightgray transition-colors duration-200 hover:bg-steel/15"
              >
                See the Work
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.24}>
            <p className="mt-5 text-sm text-mediumgray">
              Free 30-minute call · No pitch deck · I&apos;ll tell you if I&apos;m not the right fit
            </p>
          </Reveal>

          <Reveal delay={0.3}>
            <div className="mt-12 border-t border-deepsteel pt-6">
              <p className="text-xs font-medium tracking-wider text-mediumgray uppercase">
                Municipal contracts · Private haulers · Regional MRFs · Transfer stations
              </p>
            </div>
          </Reveal>
        </motion.div>

        <div className="relative h-[420px] w-full sm:h-[520px] lg:h-[600px]">
          {artifacts.map((a, i) => (
            <ArtifactCard key={a.label} {...a} index={i} reduced={reduced} scrollY={scrollY} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ArtifactCard({ label, tint, depth, x, y, w, index, reduced, scrollY }) {
  const cardY = useTransform(scrollY, [0, 900], [0, -depth])

  return (
    <motion.div
      initial={reduced ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, delay: 0.15 + index * 0.1, ease: [0.4, 0, 0.2, 1] }}
      style={{ left: x, top: y, width: w, ...(reduced ? {} : { y: cardY }) }}
      className="absolute"
    >
      <div className="overflow-hidden rounded-xl border border-white/10 shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-sm">
        <div className={`aspect-[4/3] bg-gradient-to-br ${tint}`}>
          <div className="h-full w-full bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.22),transparent_60%)]" />
        </div>
        <div className="bg-nightyard/90 px-3 py-2">
          <p className="truncate text-[11px] font-medium text-lightgray/90">{label}</p>
        </div>
      </div>
    </motion.div>
  )
}
