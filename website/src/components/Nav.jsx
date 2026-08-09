import { useEffect, useState } from 'react'

const links = [
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'Approach', href: '#approach' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[1000] transition-all duration-[250ms] ${
        scrolled ? 'bg-nightyard/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
      }`}
    >
      <div
        className={`mx-auto flex max-w-[1440px] items-center justify-between px-6 transition-all duration-[250ms] ${
          scrolled ? 'h-[60px]' : 'h-[60px] md:h-[72px]'
        }`}
      >
        <a href="#top" className="font-serif text-xl text-white md:text-2xl">
          Isa<span className="text-hivis">Creative</span>Click
        </a>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-lightgray/85 transition-colors hover:text-hivis"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            className="rounded-lg bg-hivis px-6 py-3 text-sm font-semibold text-nightyard transition-all duration-200 hover:shadow-[0_6px_16px_rgba(245,165,36,0.4)]"
          >
            Book a Consultation
          </a>
        </nav>

        <button
          onClick={() => setOpen((v) => !v)}
          className="flex h-11 w-11 items-center justify-center text-white lg:hidden"
          aria-expanded={open}
          aria-label="Toggle navigation menu"
        >
          <span className="relative block h-4 w-6">
            <span
              className={`absolute left-0 h-0.5 w-6 bg-current transition-all ${
                open ? 'top-2 rotate-45' : 'top-0'
              }`}
            />
            <span
              className={`absolute left-0 top-2 h-0.5 w-6 bg-current transition-opacity ${
                open ? 'opacity-0' : 'opacity-100'
              }`}
            />
            <span
              className={`absolute left-0 h-0.5 w-6 bg-current transition-all ${
                open ? 'top-2 -rotate-45' : 'top-4'
              }`}
            />
          </span>
        </button>
      </div>

      {open && (
        <nav className="bg-nightyard/98 border-t border-deepsteel backdrop-blur-md lg:hidden" aria-label="Mobile">
          <div className="flex flex-col px-6 py-4">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="border-b border-deepsteel/60 py-4 text-base font-medium text-lightgray"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-6 rounded-lg bg-hivis px-6 py-4 text-center text-base font-semibold text-nightyard"
            >
              Book a Consultation
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}
