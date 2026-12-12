import { useEffect, useState } from 'react'

const links = [
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Process', href: '#process' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[1000] bg-white/95 backdrop-blur-md transition-shadow duration-[250ms] ${
        scrolled ? 'shadow-[0_1px_0_#DCE4EE,0_6px_20px_rgba(11,37,69,0.06)]' : ''
      }`}
    >
      <div className="mx-auto flex h-[64px] max-w-[1200px] items-center justify-between px-6 md:h-[72px]">
        <a href="#top" className="font-bold tracking-tight text-xl text-navy md:text-2xl">
          Isa<span className="text-royal">Creative</span>Click
        </a>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[15px] font-medium text-slate transition-colors hover:text-royal"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            className="rounded-lg bg-navy px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-royal"
          >
            Start a Project
          </a>
        </nav>

        <button
          onClick={() => setOpen((v) => !v)}
          className="flex h-11 w-11 items-center justify-center text-navy lg:hidden"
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
        <nav className="border-t border-hairline bg-white lg:hidden" aria-label="Mobile">
          <div className="flex flex-col px-6 py-4">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="border-b border-hairline py-4 text-base font-medium text-ink"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-6 rounded-lg bg-navy px-6 py-4 text-center text-base font-semibold text-white"
            >
              Start a Project
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}
