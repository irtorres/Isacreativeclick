import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { Reveal } from './motion'
import { stats } from '../content'

// Project-type cards, not client work: real samples replace these later.
const artifacts = [
  { label: 'Brand Identity', tint: 'from-navy to-royal', depth: 40, x: '0%', y: '2%', w: '46%' },
  { label: 'Campaign', tint: 'from-royal to-azure', depth: 110, x: '50%', y: '14%', w: '46%' },
  { label: 'Video & Motion', tint: 'from-navy-deep to-navy', depth: 20, x: '4%', y: '46%', w: '46%' },
  { label: 'Web & UX', tint: 'from-azure to-sky', depth: 140, x: '52%', y: '58%', w: '46%' },
]

export default function Hero() {
  const reduced = useReducedMotion()
  const { scrollY } = useScroll()

  return (
    <section id="top" className="relative overflow-hidden bg-white pt-[64px] md:pt-[72px]">
      <div
        aria-hidden
        className="absolute -right-[20%] -top-[30%] h-[80%] w-[70%] rounded-full bg-mist blur-3xl"
      />

      <div className="relative mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-16 px-6 py-16 lg:grid-cols-[55fr_45fr] lg:py-24">
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-hairline bg-mist px-4 py-2 text-xs font-semibold tracking-wide text-royal uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-royal" />
              Creative Director · Brand &amp; Marketing · EN / ES
            </span>
          </Reveal>

          <Reveal delay={0.06}>
            <h1 className="mt-8 font-bold tracking-tight text-[clamp(2.25rem,6vw,3.25rem)] leading-[1.1] text-navy">
              Creative Direction for Brands{' '}
              <span className="gradient-text">With Something to Say.</span>
            </h1>
          </Reveal>

          <Reveal delay={0.12}>
            <p className="mt-6 max-w-xl text-lg leading-[1.7] text-slate">
              I&apos;m Isabel Rodas, a graphic designer turned brand manager. I direct identities,
              campaigns, video, websites, print and vehicle graphics as one consistent system, in
              English and Spanish.
            </p>
          </Reveal>

          <Reveal delay={0.18}>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a
                href="#contact"
                className="rounded-lg bg-navy px-8 py-4 text-center text-base font-semibold text-white transition-all duration-[220ms] hover:-translate-y-px hover:bg-royal active:scale-[0.98]"
              >
                Start a Project
              </a>
              <a
                href="#services"
                className="rounded-lg border-2 border-navy px-8 py-4 text-center text-base font-semibold text-navy transition-colors duration-200 hover:bg-mist"
              >
                What I Do
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.24}>
            <dl className="mt-12 grid grid-cols-3 gap-6 border-t border-hairline pt-8">
              {stats.map((s) => (
                <div key={s.label}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="font-bold tracking-tight text-2xl text-navy md:text-3xl">{s.value}</dd>
                  <dd className="mt-1 text-xs leading-snug text-muted md:text-sm">{s.label}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <div className="relative h-[380px] w-full sm:h-[500px] lg:h-[560px]">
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
      <div className="overflow-hidden rounded-xl border border-hairline bg-white shadow-[0_16px_40px_rgba(11,37,69,0.16)]">
        <div className={`aspect-[4/3] bg-gradient-to-br ${tint}`}>
          <div className="h-full w-full bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.25),transparent_60%)]" />
        </div>
        <div className="px-3 py-2">
          <p className="truncate text-xs font-semibold text-navy">{label}</p>
        </div>
      </div>
    </motion.div>
  )
}
