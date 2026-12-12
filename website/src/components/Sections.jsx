import { useState } from 'react'
import { Reveal, Parallax } from './motion'
import {
  services,
  sectors,
  process,
  experience,
  education,
  engagements,
  faqs,
  linkedinUrl,
  email,
} from '../content'

const h2 = 'font-bold tracking-tight text-[clamp(1.875rem,4vw,2.5rem)] leading-[1.15] text-navy'
const eyebrow = 'text-xs font-semibold tracking-[0.14em] text-royal uppercase'

export function Services() {
  return (
    <section id="services" className="bg-mist px-6 py-[72px] md:py-24 lg:py-[120px]">
      <div className="mx-auto max-w-[1200px]">
        <Reveal>
          <p className={eyebrow}>Services</p>
          <h2 className={`mt-3 max-w-3xl ${h2}`}>One Creative Lead for Every Piece of the Brand</h2>
          <p className="mt-5 max-w-2xl text-lg leading-[1.7] text-slate">
            Hire me for a single project or the whole system. Either way, every piece is designed to
            work with the others.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <Reveal key={s.name} delay={(i % 4) * 0.05}>
              <div className="flex h-full flex-col rounded-xl border border-hairline bg-white p-7 shadow-[0_2px_8px_rgba(11,37,69,0.05)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_28px_rgba(11,37,69,0.10)]">
                <span className="font-bold tracking-tight text-2xl text-royal">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-4 text-lg font-bold leading-snug text-navy">{s.name}</h3>
                <p className="mt-3 flex-1 text-[15px] leading-[1.7] text-slate">{s.outcome}</p>
                <p className="mt-5 border-t border-hairline pt-4 text-sm font-medium text-muted">
                  {s.deliverable}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Sectors() {
  return (
    <section className="bg-white px-6 py-[72px] md:py-24 lg:py-[120px]">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-start gap-14 lg:grid-cols-[2fr_3fr]">
        <Reveal>
          <p className={eyebrow}>Range</p>
          <h2 className={`mt-3 ${h2}`}>Projects Across Industries</h2>
          <p className="mt-5 text-lg leading-[1.7] text-slate">
            My work has run from storefronts to truck fleets. The thinking travels: understand how
            the business really works, then make the brand say so clearly.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2">
          {sectors.map((s, i) => (
            <Reveal key={s.name} delay={i * 0.05}>
              <div className="border-t-2 border-navy pt-5">
                <h3 className="text-lg font-bold text-navy">{s.name}</h3>
                <p className="mt-3 text-[15px] leading-[1.7] text-slate">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Work() {
  const tiles = [
    { label: 'Brand identity', tint: 'from-navy to-royal' },
    { label: 'Campaign', tint: 'from-royal to-azure' },
    { label: 'Video', tint: 'from-navy-deep to-navy' },
    { label: 'Website', tint: 'from-azure to-sky' },
    { label: 'Print & signage', tint: 'from-navy to-azure' },
    { label: 'Vehicle graphics', tint: 'from-royal to-navy-deep' },
  ]

  return (
    <section id="work" className="bg-mist px-6 py-[72px] md:py-24 lg:py-[120px]">
      <div className="mx-auto max-w-[1200px]">
        <Reveal>
          <p className={eyebrow}>Selected Work</p>
          <h2 className={`mt-3 ${h2}`}>Work</h2>
          <p className="mt-5 max-w-2xl text-lg leading-[1.7] text-slate">
            A portfolio across identity, campaigns, video, web, print and fleet. Project images go
            here.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {tiles.map((t, i) => (
            <Reveal key={t.label} delay={(i % 3) * 0.05}>
              <Parallax distance={12}>
                <figure className="overflow-hidden rounded-xl border border-hairline bg-white shadow-[0_2px_8px_rgba(11,37,69,0.05)]">
                  <div className={`aspect-[4/3] bg-gradient-to-br ${t.tint}`}>
                    <div className="flex h-full w-full items-end bg-[radial-gradient(circle_at_70%_20%,rgba(255,255,255,0.22),transparent_55%)] p-4">
                      <span className="text-xs font-medium text-white/85">Project image placeholder</span>
                    </div>
                  </div>
                  <figcaption className="px-5 py-4 text-sm font-semibold text-navy">{t.label}</figcaption>
                </figure>
              </Parallax>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-12 rounded-xl border border-dashed border-royal/40 bg-white p-8 text-center">
            <p className="text-sm font-semibold tracking-wider text-royal uppercase">
              Case studies &amp; testimonials
            </p>
            <p className="mx-auto mt-3 max-w-2xl text-base leading-[1.7] text-slate">
              Reserved for real client results and quotes once permission is cleared. Nothing here
              is invented.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export function Process() {
  return (
    <section id="process" className="bg-white px-6 py-[72px] md:py-24 lg:py-[120px]">
      <div className="mx-auto max-w-[1200px]">
        <Reveal>
          <p className={eyebrow}>Process</p>
          <h2 className={`mt-3 ${h2}`}>How a Project Runs</h2>
        </Reveal>

        <ol className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {process.map((p, i) => (
            <Reveal key={p.step} delay={i * 0.06}>
              <li className="h-full">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-navy text-sm font-semibold text-white">
                    {i + 1}
                  </span>
                  <span className="h-px flex-1 bg-hairline" aria-hidden />
                </div>
                <h3 className="mt-5 text-xl font-bold text-navy">{p.step}</h3>
                <p className="mt-3 text-[15px] leading-[1.7] text-slate">{p.body}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function About() {
  return (
    <section id="about" className="bg-mist px-6 py-[72px] md:py-24 lg:py-[120px]">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-14 lg:grid-cols-2">
        <Reveal>
          <p className={eyebrow}>About</p>
          <h2 className={`mt-3 ${h2}`}>Designer First. Brand Manager by Practice.</h2>
          <div className="mt-6 space-y-5 text-lg leading-[1.7] text-slate">
            <p>
              I studied graphic design at Universidad del Azuay and spent my early career freelancing:
              logos, websites, branding and animation, managing each project from first sketch to
              final file. I also ran a YouTube channel teaching design strategy to about a thousand
              subscribers.
            </p>
            <p>
              Retail taught me the customer side. Six years at T-Mobile, from sales associate to
              assistant manager, meant promoting events, training teams on in-store marketing and
              being measured on results.
            </p>
            <p>
              Today I lead marketing and brand in-house for an environmental services company,
              and I&apos;m completing an Executive MBA at Florida Atlantic University. I bring that
              mix of craft, business sense and bilingual communication to every project.
            </p>
          </div>
          <a
            href={linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex items-center gap-2 font-semibold text-royal hover:text-navy"
          >
            View my LinkedIn profile <span aria-hidden>→</span>
          </a>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="rounded-xl border border-hairline bg-white p-8 shadow-[0_2px_8px_rgba(11,37,69,0.05)]">
            <h3 className="text-sm font-semibold tracking-wider text-muted uppercase">Experience</h3>
            <ul className="mt-5 divide-y divide-hairline">
              {experience.map((e) => (
                <li key={e.role + e.dates} className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between">
                  <div>
                    <p className="font-semibold text-navy">{e.role}</p>
                    <p className="text-sm text-slate">{e.org}</p>
                  </div>
                  <p className="shrink-0 text-sm text-muted">{e.dates}</p>
                </li>
              ))}
            </ul>

            <h3 className="mt-8 text-sm font-semibold tracking-wider text-muted uppercase">Education</h3>
            <ul className="mt-4 space-y-3">
              {education.map((e) => (
                <li key={e.degree}>
                  <p className="font-semibold text-navy">{e.degree}</p>
                  <p className="text-sm text-slate">{e.school}</p>
                </li>
              ))}
            </ul>

            <h3 className="mt-8 text-sm font-semibold tracking-wider text-muted uppercase">Languages</h3>
            <p className="mt-3 text-slate">Spanish (native) · English (fluent)</p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export function Engagements() {
  return (
    <section className="bg-white px-6 py-[72px] md:py-24 lg:py-[120px]">
      <div className="mx-auto max-w-[1200px]">
        <Reveal>
          <p className={`text-center ${eyebrow}`}>Working Together</p>
          <h2 className={`mt-3 text-center ${h2}`}>Pick the Shape That Fits</h2>
          <p className="mx-auto mt-5 max-w-2xl text-center text-lg leading-[1.7] text-slate">
            Every project is scoped after a free discovery call. Here is how engagements usually
            look.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {engagements.map((e, i) => (
            <Reveal key={e.tier} delay={i * 0.06}>
              <div
                className={`flex h-full flex-col rounded-xl p-8 transition-all duration-300 hover:-translate-y-1 ${
                  e.featured
                    ? 'bg-navy text-white shadow-[0_16px_40px_rgba(11,37,69,0.25)]'
                    : 'border border-hairline bg-white shadow-[0_2px_8px_rgba(11,37,69,0.05)]'
                }`}
              >
                {e.featured && (
                  <span className="mb-4 inline-block self-start rounded-full bg-sky px-3 py-1 text-xs font-semibold text-navy">
                    Most Common
                  </span>
                )}
                <h3 className={`text-2xl font-bold ${e.featured ? 'text-white' : 'text-navy'}`}>
                  {e.tier}
                </h3>
                <p className={`mt-3 text-base leading-[1.7] ${e.featured ? 'text-white/85' : 'text-slate'}`}>
                  {e.for}
                </p>

                <ul className="mt-7 flex-1 space-y-3">
                  {e.includes.map((item) => (
                    <li key={item} className="flex gap-3">
                      <svg
                        viewBox="0 0 24 24"
                        className={`mt-1 h-4 w-4 shrink-0 fill-none stroke-2 ${e.featured ? 'stroke-sky' : 'stroke-royal'}`}
                        aria-hidden
                      >
                        <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <span className={`text-base ${e.featured ? 'text-white/90' : 'text-slate'}`}>
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>

                <p className={`mt-7 text-sm font-semibold ${e.featured ? 'text-sky' : 'text-royal'}`}>
                  Typical timeline: {e.timeline}
                </p>

                <a
                  href="#contact"
                  className={`mt-5 rounded-lg px-6 py-4 text-center text-base font-semibold transition-colors duration-200 ${
                    e.featured
                      ? 'bg-white text-navy hover:bg-mist'
                      : 'border-2 border-navy text-navy hover:bg-mist'
                  }`}
                >
                  {e.cta}
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function FAQ() {
  return (
    <section className="bg-mist px-6 py-[72px] md:py-24">
      <div className="mx-auto max-w-[860px]">
        <Reveal>
          <h2 className={`text-center ${h2}`}>Straight Answers</h2>
        </Reveal>
        <div className="mt-10 divide-y divide-hairline border-y border-hairline">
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
          <span className="text-lg font-semibold text-navy">{q}</span>
          <span
            className={`shrink-0 text-2xl leading-none text-royal transition-transform duration-300 ${
              open ? 'rotate-45' : ''
            }`}
            aria-hidden
          >
            +
          </span>
        </button>
        {open && <p className="pb-6 text-base leading-[1.7] text-slate">{a}</p>}
      </div>
    </Reveal>
  )
}

export function FinalCTA() {
  return (
    <section id="contact" className="brand-gradient px-6 py-[90px] lg:py-[130px]">
      <div className="mx-auto max-w-[800px] text-center">
        <Reveal>
          <h2 className="font-bold tracking-tight text-[clamp(2rem,5vw,3rem)] leading-[1.1] text-white">
            Have a Project in Mind?
          </h2>
        </Reveal>
        <Reveal delay={0.06}>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-[1.7] text-white/85">
            Book a free 30-minute call. Tell me what you&apos;re building, whether it&apos;s a logo, a
            launch, a video or a whole brand, and I&apos;ll tell you how I&apos;d approach it.
          </p>
        </Reveal>
        <Reveal delay={0.12}>
          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href={`mailto:${email}`}
              className="rounded-lg bg-white px-8 py-4 text-base font-semibold text-navy transition-all duration-[220ms] hover:-translate-y-px hover:bg-mist active:scale-[0.98]"
            >
              Book a Free Call
            </a>
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border-2 border-white/80 px-8 py-4 text-base font-semibold text-white transition-colors duration-200 hover:bg-white/10"
            >
              Connect on LinkedIn
            </a>
          </div>
        </Reveal>
        <Reveal delay={0.18}>
          <p className="mt-8 text-sm text-white/75">
            Free consultation · English or Spanish · You own all final files
          </p>
        </Reveal>
      </div>
    </section>
  )
}

export function Footer() {
  const nav = [
    { label: 'Services', href: '#services' },
    { label: 'Work', href: '#work' },
    { label: 'Process', href: '#process' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ]

  return (
    <footer className="bg-navy-deep px-6 pt-16 pb-10">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-12 md:grid-cols-3">
        <div>
          <span className="font-bold tracking-tight text-2xl text-white">
            Isa<span className="text-sky">Creative</span>Click
          </span>
          <p className="mt-4 text-sm leading-[1.7] text-white/75">
            Creative direction, brand and marketing for projects of every kind.
          </p>
          <p className="mt-4 text-sm font-medium text-white">Isabel Rodas, Creative Director</p>
        </div>

        <div>
          <h3 className="text-sm font-semibold tracking-wider text-white uppercase">Explore</h3>
          <ul className="mt-5 space-y-3">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="text-sm text-white/75 hover:text-sky">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold tracking-wider text-white uppercase">Contact</h3>
          <ul className="mt-5 space-y-3 text-sm">
            <li>
              <a href={`mailto:${email}`} className="text-white/75 hover:text-sky">
                {email}
              </a>
            </li>
            <li>
              <a href={linkedinUrl} target="_blank" rel="noreferrer" className="text-white/75 hover:text-sky">
                LinkedIn
              </a>
            </li>
            <li className="text-white/75">English · Español</li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-14 max-w-[1200px] border-t border-white/15 pt-8">
        <p className="text-xs text-white/60">
          © {new Date().getFullYear()} IsaCreativeClick. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
