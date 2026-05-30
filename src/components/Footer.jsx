import React, { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const NAV = [
  { to: '/', label: 'Home' },
  { to: '/houses', label: 'Listings' },
  { to: '/activities', label: 'Services' },
  { to: '/about', label: 'About' },
  { to: '/reserve', label: 'Schedule a viewing' },
  { to: '/contact', label: 'Contact' },
]

export default function Footer() {
  const ref = useRef(null)
  const markRef = useRef(null)

  useEffect(() => {
    if (!ref.current || !markRef.current) return
    const ctx = gsap.context(() => {
      gsap.fromTo(markRef.current, { y: 60, opacity: 0.5 }, {
        y: -20, opacity: 1, ease: 'none',
        scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom bottom', scrub: 1.2 },
      })
      gsap.from(ref.current.querySelectorAll('.f-anim'), {
        opacity: 0, y: 24, stagger: 0.08, duration: 1.0, ease: 'expo.out',
        scrollTrigger: { trigger: ref.current, start: 'top 75%', once: true },
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <footer ref={ref} className="relative pt-44 pb-10 overflow-hidden">
      <div className="px-6 sm:px-10 grid grid-cols-12 gap-8 items-start">
        <div className="col-span-12 sm:col-span-6 f-anim">
          <p className="text-meta mb-6">Talk to us</p>
          <p className="text-section text-[var(--color-ink)] max-w-[34rem] leading-[1.18]">
            Buying, selling, or just thinking about a move. We answer every note in person, usually the same day.
          </p>
          <Link to="/contact" className="mt-10 inline-flex items-center gap-3 pill bg-[var(--color-ink)] text-[var(--color-bg)] px-6 py-3 text-sm hover:bg-[var(--color-accent)]">
            Send a note
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M1 11L11 1M11 1H4M11 1V8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>
          </Link>
          <div className="mt-12 flex items-center gap-3">
            {[['in', 'LinkedIn'], ['ig', 'Instagram'], ['fb', 'Facebook']].map(([s, label]) => (
              <a key={s} href="#" aria-label={label} className="pill hairline-muted w-10 h-10 grid place-items-center text-xs uppercase hover:bg-[var(--color-ink)]/5">{s}</a>
            ))}
          </div>
        </div>

        <div className="col-span-6 sm:col-span-3 sm:col-start-8 f-anim">
          <p className="text-meta mb-5">Navigate</p>
          <ul className="space-y-2 text-md">
            {NAV.map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="hover:text-[var(--color-accent)]">{n.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="col-span-6 sm:col-span-2 sm:col-start-11 f-anim">
          <p className="text-meta mb-5">Offices</p>
          <ul className="space-y-2 text-sm text-[var(--color-muted)]">
            <li>Greenwich</li>
            <li>Carmel</li>
            <li>Park City</li>
            <li>Hudson, NY</li>
          </ul>
        </div>
      </div>

      <div className="px-6 sm:px-10 mt-20 hairline-muted border-t">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-meta py-6 items-center">
          <span className="text-left">NORTH &amp; OAK &copy; 2026</span>
          <span className="sm:text-center">Licensed in CT, CA, UT, NY</span>
          <span className="sm:text-right">Equal Housing Opportunity</span>
        </div>
      </div>

      <div className="relative w-full overflow-hidden pt-6">
        <h2
          ref={markRef}
          className="text-[var(--color-ink)] text-center font-normal whitespace-nowrap will-change-transform flex items-baseline justify-center gap-2 sm:gap-4"
          style={{ fontSize: 'clamp(3.5rem, 17vw, 16rem)', letterSpacing: '-0.05em', lineHeight: 0.82 }}
        >
          <span>NORTH</span>
          <span className="text-serif text-[0.78em] translate-y-[-0.04em] inline-block text-[var(--color-muted)]">&amp;</span>
          <span>OAK</span>
        </h2>
      </div>

      <div className="px-6 sm:px-10 pt-6 pb-24 text-center">
        <p className="text-meta">
          Made by{' '}
          <a
            href="https://www.cylizard.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--color-ink)] hover:text-[var(--color-accent)] transition-colors"
          >
            Cylizard
          </a>
        </p>
      </div>
    </footer>
  )
}
