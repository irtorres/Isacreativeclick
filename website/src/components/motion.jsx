import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

const EASE = 'cubic-bezier(0.4, 0, 0.2, 1)'

/**
 * Scroll-triggered fade + rise.
 *
 * Built to fail visible: if IntersectionObserver is missing, or the observer
 * never fires, a scroll/resize backstop still reveals the content. Copy on a
 * sales page must never be permanently stuck at opacity 0.
 */
export function Reveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const inView = () => {
      const r = el.getBoundingClientRect()
      return r.top < window.innerHeight && r.bottom > 0
    }

    if (typeof IntersectionObserver === 'undefined') {
      setShown(true)
      return
    }

    let io
    const cleanup = () => {
      io?.disconnect()
      window.removeEventListener('scroll', check)
      window.removeEventListener('resize', check)
    }

    function check() {
      if (inView()) {
        setShown(true)
        cleanup()
      }
    }

    io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShown(true)
          cleanup()
        }
      },
      { rootMargin: '0px 0px -80px 0px' }
    )
    io.observe(el)

    // Backstop for the case the observer never delivers.
    window.addEventListener('scroll', check, { passive: true })
    window.addEventListener('resize', check, { passive: true })
    check()

    return cleanup
  }, [])

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: shown ? 1 : 0,
        transform: shown || reduced ? 'none' : 'translateY(12px)',
        transition: `opacity 500ms ${EASE} ${delay}s, transform 500ms ${EASE} ${delay}s`,
      }}
    >
      {children}
    </div>
  )
}

export function Stagger({ children, className = '', step = 0.06 }) {
  return (
    <div className={className}>
      {Array.isArray(children)
        ? children.map((child, i) => (
            <Reveal key={i} delay={i * step}>
              {child}
            </Reveal>
          ))
        : children}
    </div>
  )
}

export function Parallax({ children, distance = 60, className = '' }) {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], [distance, -distance])

  return (
    <div ref={ref} className={className}>
      <motion.div style={reduced ? undefined : { y }}>{children}</motion.div>
    </div>
  )
}
