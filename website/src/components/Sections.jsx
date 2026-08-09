import { useState } from 'react'
import { Reveal, Parallax } from './motion'
import {
  problems,
  services,
  engagements,
  collaborators,
  municipalCapabilities,
  faqs,
} from '../content'

export function Problems() {
  return (
    <section className="bg-lightgray px-6 py-[60px] md:py-20 lg:py-[120px]">
      <div className="mx-auto max-w-[1200px]">
        <Reveal>
          <h2 className="max-w-3xl font-serif text-[clamp(1.75rem,4vw,2.25rem)] leading-[1.15] text-darkblue">
            Still Wrapping Trucks One at a Time and Hoping the Mailer Made Sense?
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {problems.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.06}>
              <div className="h-full border-t-2 border-steel pt-6">
                <h3 className="text-xl font-bold text-darkblue">{p.title}</h3>
                <p className="mt-4 text-base leading-[1.6] text-mediumgray">{p.body}</p>
                <p className="mt-5 text-base italic text-rust">{p.cost}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Solution() {
  return (
    <section id="approach" className="bg-white px-6 py-[60px] md:py-20 lg:py-[120px]">
      <div className="mx-auto max-w-[1200px]">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
          <div>
            <Reveal>
              <h2 className="font-serif text-[clamp(1.75rem,4vw,2.25rem)] leading-[1.15] text-darkblue">
                One System. Every Surface Your Company Touches.
              </h2>
            </Reveal>

            <Reveal delay={0.06}>
              <p className="mt-8 text-lg leading-[1.6] text-mediumgray">
                The problem is not that any single piece is bad. It is that the truck, the video,
                the site, the sign and the mailer were each solved separately, by different people,
                in different years, with no shared reference. Nothing is wrong. Nothing matches.
              </p>
            </Reveal>

            <Reveal delay={0.12}>
              <p className="mt-6 text-lg leading-[1.6] text-mediumgray">
                Every engagement starts inside the operation — the yard, the routes, the safety
                walk-through, the city&apos;s approval calendar — before anything gets designed. The
                work is built with the municipality and the people running the routes, because a
                brand system that ignores how the work actually gets done is decoration.
              </p>
            </Reveal>

            <Reveal delay={0.18}>
              <p className="mt-6 text-lg leading-[1.6] text-mediumgray">
                The result is an operation that presents the way it performs: drivers who understand
                the protocol, residents who read the notice, a fleet that reads as one company, and
                a capability packet nobody sets down.
              </p>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="mt-10 border-l-4 border-steel bg-lightgray/60 p-8">
                <span className="block h-1 w-12 bg-hivis" />
                <p className="mt-4 text-lg leading-[1.5] font-medium text-darkblue">
                  &ldquo;Unlike a general marketing agency, I already know what a confined-space
                  protocol requires, how long your city&apos;s approval chain takes, and why a mailer
                  has to be legible standing at a mailbox in the rain.&rdquo;
                </p>
              </div>
            </Reveal>
          </div>

          <Parallax distance={40}>
            <SystemDiagram />
          </Parallax>
        </div>
      </div>
    </section>
  )
}

function SystemDiagram() {
  const nodes = ['Video', 'Brand', 'Web', 'Fleet', 'Print', 'Signage']

  return (
    <div className="relative aspect-square w-full max-w-[520px] mx-auto">
      <div className="brand-gradient absolute inset-[28%] rounded-full opacity-90 shadow-[0_0_60px_rgba(245,165,36,0.25)]" />
      <div className="absolute inset-[28%] flex items-center justify-center rounded-full">
        <span className="text-center font-serif text-lg leading-tight text-white">
          One
          <br />
          System
        </span>
      </div>

      {nodes.map((n, i) => {
        const angle = (i / nodes.length) * Math.PI * 2 - Math.PI / 2
        const left = 50 + Math.cos(angle) * 40
        const top = 50 + Math.sin(angle) * 40
        return (
          <div
            key={n}
            style={{ left: `${left}%`, top: `${top}%` }}
            className="absolute flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-hairline bg-white text-sm font-semibold text-deepsteel shadow-[0_2px_8px_rgba(20,33,43,0.08)]"
          >
            {n}
          </div>
        )
      })}

      <svg aria-hidden className="absolute inset-0 h-full w-full" viewBox="0 0 100 100">
        {nodes.map((n, i) => {
          const angle = (i / nodes.length) * Math.PI * 2 - Math.PI / 2
          return (
            <line
              key={n}
              x1="50"
              y1="50"
              x2={50 + Math.cos(angle) * 40}
              y2={50 + Math.sin(angle) * 40}
              stroke="#3F6B7A"
              strokeWidth="0.4"
              strokeDasharray="2 2"
              opacity="0.5"
            />
          )
        })}
      </svg>
    </div>
  )
}

export function Services() {
  const [featured, rest] = [services.slice(0, 3), services.slice(3)]

  return (
    <section id="services" className="bg-lightgray px-6 py-[60px] md:py-20 lg:py-[120px]">
      <div className="mx-auto max-w-[1200px]">
        <Reveal>
          <h2 className="font-serif text-[clamp(1.75rem,4vw,2.25rem)] leading-[1.15] text-darkblue">
            What I Build
          </h2>
        </Reveal>

        <div className="mt-16 space-y-16 lg:space-y-24">
          {featured.map((s, i) => (
            <Reveal key={s.name}>
              <div
                className={`grid grid-cols-1 items-center gap-10 md:grid-cols-2 ${
                  i % 2 === 1 ? 'md:[&>*:first-child]:order-2' : ''
                }`}
              >
                <div>
                  <span className="text-xs font-semibold tracking-wider text-steel uppercase">
                    0{i + 1}
                  </span>
                  <h3 className="mt-3 text-2xl font-bold leading-[1.25] text-darkblue lg:text-[28px]">
                    {s.name}
                  </h3>
                  <p className="mt-5 text-lg leading-[1.6] text-mediumgray">{s.outcome}</p>
                  <p className="mt-5 border-l-2 border-hivis pl-4 text-sm font-medium text-deepsteel">
                    {s.deliverable}
                  </p>
                </div>
                <Parallax distance={30}>
                  <div className="aspect-[4/3] overflow-hidden rounded-xl border border-hairline bg-white shadow-[0_2px_8px_rgba(20,33,43,0.08)]">
                    <div
                      className={`h-full w-full bg-gradient-to-br ${
                        ['from-hivis to-ember', 'from-steel to-deepsteel', 'from-ember to-oxide'][i]
                      } opacity-90`}
                    >
                      <div className="flex h-full w-full items-end bg-[radial-gradient(circle_at_70%_20%,rgba(255,255,255,0.25),transparent_55%)] p-5">
                        <span className="text-xs font-medium text-white/90">
                          Work photography placeholder
                        </span>
                      </div>
                    </div>
                  </div>
                </Parallax>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-20 grid grid-cols-1 gap-6 md:grid-cols-2">
          {rest.map((s, i) => (
            <Reveal key={s.name} delay={i * 0.06}>
              <div className="h-full rounded-xl border border-hairline bg-white p-8 shadow-[0_2px_8px_rgba(20,33,43,0.08)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(20,33,43,0.12)]">
                <h3 className="text-xl font-bold text-darkblue">{s.name}</h3>
                <p className="mt-4 text-base leading-[1.6] text-mediumgray">{s.outcome}</p>
                <p className="mt-4 text-sm font-medium text-steel">{s.deliverable}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Work() {
  return (
    <section id="work" className="relative overflow-hidden bg-nightyard px-6 py-[60px] md:py-20 lg:py-[120px]">
      <div className="brand-gradient pointer-events-none absolute inset-0 opacity-[0.10]" aria-hidden />
      <div className="relative mx-auto max-w-[1200px]">
        <Reveal>
          <h2 className="font-serif text-[clamp(1.75rem,4vw,2.25rem)] leading-[1.15] text-white">
            See the Work
          </h2>
        </Reveal>

        <Reveal delay={0.06}>
          <p className="mt-5 max-w-2xl text-lg leading-[1.6] text-lightgray/75">
            A capability reel cutting between a wrapped truck rolling out, a frame from a safety
            video, a brand guideline spread, a resident mailer, and a site on a phone.
          </p>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="mx-auto mt-12 aspect-video max-w-[900px] overflow-hidden rounded-xl border border-white/10 bg-black/40">
            <div className="flex h-full w-full flex-col items-center justify-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-hivis">
                <svg viewBox="0 0 24 24" className="ml-1 h-6 w-6 fill-nightyard" aria-hidden>
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
              <p className="text-sm text-lightgray/60">Capability reel — video placeholder</p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.18}>
          <div className="mt-14 rounded-xl border border-dashed border-steel/50 p-8 text-center">
            <p className="text-sm font-semibold tracking-wider text-hivis uppercase">
              Case studies &amp; testimonials
            </p>
            <p className="mx-auto mt-3 max-w-2xl text-base leading-[1.6] text-lightgray/70">
              Reserved for real client results, quotes, and municipality seals once written
              permission is cleared. Nothing here is placeholder-invented on purpose — this audience
              can tell.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export function Engagements() {
  return (
    <section className="bg-white px-6 py-[60px] md:py-20 lg:py-[120px]">
      <div className="mx-auto max-w-[1400px]">
        <Reveal>
          <h2 className="text-center font-serif text-[clamp(1.75rem,4vw,2.25rem)] leading-[1.15] text-darkblue">
            How Working Together Looks
          </h2>
        </Reveal>
        <Reveal delay={0.06}>
          <p className="mx-auto mt-5 max-w-2xl text-center text-lg text-mediumgray">
            Scope varies too widely to publish a rate card. What follows is the shape of the
            relationship — pricing comes after a discovery call.
          </p>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {engagements.map((e, i) => (
            <Reveal key={e.tier} delay={i * 0.06}>
              <div
                className={`flex h-full min-h-[500px] flex-col rounded-xl p-8 transition-all duration-300 hover:-translate-y-1 ${
                  e.featured
                    ? 'border-2 border-hivis bg-nightyard shadow-[0_8px_24px_rgba(20,33,43,0.18)] lg:-translate-y-2'
                    : 'border border-hairline bg-white shadow-[0_2px_8px_rgba(20,33,43,0.08)]'
                }`}
              >
                {e.featured && (
                  <span className="mb-4 inline-block self-start rounded-full bg-hivis px-3 py-1 text-xs font-semibold text-nightyard">
                    Most Common
                  </span>
                )}
                <h3
                  className={`text-2xl font-bold ${e.featured ? 'text-white' : 'text-darkblue'}`}
                >
                  {e.tier}
                </h3>
                <p
                  className={`mt-4 text-base leading-[1.6] ${
                    e.featured ? 'text-lightgray/75' : 'text-mediumgray'
                  }`}
                >
                  {e.for}
                </p>

                <ul className="mt-8 flex-1 space-y-3">
                  {e.includes.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-hivis" />
                      <span
                        className={`text-base ${
                          e.featured ? 'text-lightgray/85' : 'text-mediumgray'
                        }`}
                      >
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>

                <p
                  className={`mt-8 text-sm font-semibold ${
                    e.featured ? 'text-hivis' : 'text-steel'
                  }`}
                >
                  Typical timeline: {e.timeline}
                </p>

                <a
                  href="#contact"
                  className={`mt-6 rounded-lg px-6 py-4 text-center text-base font-semibold transition-all duration-200 ${
                    e.featured
                      ? 'bg-hivis text-nightyard hover:shadow-[0_6px_16px_rgba(245,165,36,0.4)]'
                      : 'border-2 border-steel text-steel hover:bg-steel/10'
                  }`}
                >
                  {e.cta}
                </a>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-16 flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm text-mediumgray">
          {[
            'Free initial consultation',
            'Work within your procurement process',
            'You own all final files',
            'References available',
          ].map((t) => (
            <span key={t} className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-hivis" />
              {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Municipal() {
  return (
    <section id="about" className="bg-lightgray px-6 py-[60px] md:py-20 lg:py-[100px]">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-16 lg:grid-cols-2">
        <Reveal>
          <div>
            <h2 className="font-serif text-[clamp(1.5rem,3.5vw,2rem)] leading-[1.15] text-darkblue">
              I Work With the Vendors You Already Have
            </h2>
            <p className="mt-6 text-lg leading-[1.6] text-mediumgray">
              You do not have to replace your print vendor or your wrap installer. I create the
              standard and the files; they execute against a spec that removes the guesswork. If
              you would rather I manage them, I will do that too.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {collaborators.map((c) => (
                <span
                  key={c}
                  className="rounded-lg border border-hairline bg-white px-4 py-3 text-sm font-medium text-deepsteel"
                >
                  {c}
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div>
            <h2 className="font-serif text-[clamp(1.5rem,3.5vw,2rem)] leading-[1.15] text-darkblue">
              Built to Survive Municipal Review
            </h2>
            <ul className="mt-6 space-y-4">
              {municipalCapabilities.map((c) => (
                <li key={c} className="flex gap-3">
                  <svg viewBox="0 0 24 24" className="mt-1 h-5 w-5 shrink-0 fill-none stroke-steel stroke-2" aria-hidden>
                    <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span className="text-base leading-[1.6] text-mediumgray">{c}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>

      <div className="mx-auto mt-20 max-w-[900px]">
        <Reveal>
          <h3 className="text-center text-2xl font-bold text-darkblue">Straight Answers</h3>
        </Reveal>
        <div className="mt-8 divide-y divide-hairline border-y border-hairline">
          {faqs.map((f, i) => (
            <Faq key={f.q} {...f} delay={i * 0.05} />
          ))}
        </div>
      </div>
    </section>
  )
}

function Faq({ q, a, delay }) {
  const [open, setOpen] = useState(false)

  return (
    <Reveal delay={delay}>
      <div>
        <button
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="flex w-full items-center justify-between gap-4 py-6 text-left"
        >
          <span className="text-lg font-semibold text-darkblue">{q}</span>
          <span
            className={`shrink-0 text-2xl leading-none text-steel transition-transform duration-300 ${
              open ? 'rotate-45' : ''
            }`}
            aria-hidden
          >
            +
          </span>
        </button>
        {open && <p className="pb-6 text-base leading-[1.6] text-mediumgray">{a}</p>}
      </div>
    </Reveal>
  )
}

export function FinalCTA() {
  return (
    <section id="contact" className="brand-gradient px-6 py-[90px] lg:py-[150px]">
      <div className="mx-auto max-w-[800px] text-center">
        <Reveal>
          <h2 className="font-serif text-[clamp(2rem,5vw,3rem)] leading-[1.1] text-white">
            Ready to Look Like the Operation You Actually Run?
          </h2>
        </Reveal>
        <Reveal delay={0.06}>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-[1.6] text-white/90">
            Book a free 30-minute call. Tell me what&apos;s broken — the mailer, the video, the
            fleet, the site. I&apos;ll tell you what I&apos;d do about it, and whether I&apos;m the
            right person for it.
          </p>
        </Reveal>
        <Reveal delay={0.12}>
          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href="mailto:hello@isacreativeclick.com"
              className="rounded-lg bg-white px-8 py-4 text-base font-semibold text-nightyard transition-all duration-[220ms] hover:-translate-y-px hover:shadow-[0_6px_16px_rgba(0,0,0,0.3)] active:scale-[0.98]"
            >
              Book a Consultation
            </a>
            <a
              href="mailto:hello@isacreativeclick.com"
              className="rounded-lg border-2 border-white/80 px-8 py-4 text-base font-semibold text-white transition-colors duration-200 hover:bg-white/15"
            >
              Request the Capability Packet
            </a>
          </div>
        </Reveal>
        <Reveal delay={0.18}>
          <div className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-white/80">
            {['Free consultation', 'No pitch deck', 'Straight answer on fit', 'References available'].map(
              (t) => (
                <span key={t}>{t}</span>
              )
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export function Footer() {
  const cols = [
    {
      title: 'Services',
      items: [
        'Safety Video Production',
        'Municipal Communications',
        'Brand Guidelines',
        'Vehicle Wraps',
        'Website & UX',
        'Environmental Graphics',
      ],
    },
    {
      title: 'Work & Resources',
      items: ['Case Studies', 'Work Reel', 'Capability Packet', 'Approach', 'Articles'],
    },
    {
      title: 'Contact',
      items: [
        'Book a Consultation',
        'hello@isacreativeclick.com',
        'Service area: Regional',
        'Currently booking Q4',
      ],
    },
  ]

  return (
    <footer className="bg-nightyard px-6 pt-20 pb-10">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <span className="font-serif text-2xl text-white">
            Isa<span className="text-hivis">Creative</span>Click
          </span>
          <p className="mt-4 text-sm leading-[1.7] text-lightgray/70">
            Creative direction for the waste and environmental services industry.
          </p>
          <p className="mt-4 text-sm font-medium text-lightgray">
            Isabel Rodas, Creative Director
          </p>
          <div className="mt-6 flex gap-4 text-sm text-lightgray/70">
            <a href="#" className="hover:text-hivis">LinkedIn</a>
            <a href="#" className="hover:text-hivis">YouTube</a>
            <a href="#" className="hover:text-hivis">Instagram</a>
          </div>
        </div>

        {cols.map((c) => (
          <div key={c.title}>
            <h3 className="text-sm font-semibold tracking-wider text-white uppercase">{c.title}</h3>
            <ul className="mt-5 space-y-3">
              {c.items.map((i) => (
                <li key={i}>
                  <a href="#" className="text-sm leading-[1.7] text-lightgray/70 hover:text-hivis">
                    {i}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mx-auto mt-16 max-w-[1200px] border-t border-deepsteel pt-8">
        <p className="text-xs text-mediumgray">
          © {new Date().getFullYear()} IsaCreativeClick. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
