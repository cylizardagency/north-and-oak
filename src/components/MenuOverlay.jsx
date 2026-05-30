import React, { useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { gsap } from 'gsap'

const LINKS = [
  { to: '/', label: 'Home', meta: '01' },
  { to: '/houses', label: 'Listings', meta: '02' },
  { to: '/activities', label: 'Services', meta: '03' },
  { to: '/about', label: 'About', meta: '04' },
  { to: '/reserve', label: 'Schedule a viewing', meta: '05' },
  { to: '/contact', label: 'Contact', meta: '06' },
]

export default function MenuOverlay({ open, onClose }) {
  const ref = useRef(null)
  const listRef = useRef(null)
  const { pathname } = useLocation()

  useEffect(() => { onClose() }, [pathname]) // eslint-disable-line

  useEffect(() => {
    if (!ref.current) return
    if (open) {
      document.body.style.overflow = 'hidden'
      if (window.__lenis) window.__lenis.stop()
      gsap.to(ref.current, { autoAlpha: 1, duration: 0.45, ease: 'power3.out' })
      const items = listRef.current?.querySelectorAll('.menu-item') || []
      gsap.fromTo(items,
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, ease: 'expo.out', stagger: 0.06, delay: 0.1 }
      )
    } else {
      gsap.to(ref.current, { autoAlpha: 0, duration: 0.35, ease: 'power2.in' })
      document.body.style.overflow = ''
      if (window.__lenis) window.__lenis.start()
    }
    return () => { document.body.style.overflow = ''; if (window.__lenis) window.__lenis.start() }
  }, [open])

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div
      ref={ref}
      className="fixed inset-0 z-[55] bg-[var(--color-bg)]"
      style={{ opacity: 0, visibility: 'hidden', pointerEvents: open ? 'auto' : 'none' }}
    >
      <div className="absolute inset-0 grid grid-cols-12 gap-8 p-8 sm:p-12 pt-24">
        <aside className="col-span-12 sm:col-span-4 flex flex-col justify-between">
          <div>
            <p className="text-meta mb-3">NORTH &amp; OAK</p>
            <p className="text-md text-[var(--color-muted)] max-w-[20rem] leading-relaxed">
              A small real estate firm. Four markets. About a dozen listings open at any time.
            </p>
          </div>
          <div className="hidden sm:block text-sm text-[var(--color-muted)] space-y-1">
            <p>Greenwich &middot; Carmel &middot; Park City &middot; Hudson Valley</p>
            <p>hello@northoak.example</p>
            <p>+1 (203) 555 0188</p>
          </div>
        </aside>

        <nav ref={listRef} className="col-span-12 sm:col-span-8">
          <ul className="space-y-1">
            {LINKS.map((l) => (
              <li key={l.to} className="menu-item">
                <Link
                  to={l.to}
                  onClick={onClose}
                  className="group flex items-baseline justify-between border-b border-[var(--color-line)] py-4 hover:text-[var(--color-accent)] transition-colors"
                >
                  <span className="flex items-baseline gap-4">
                    <span className="text-meta text-[var(--color-muted)]">{l.meta}</span>
                    <span className="text-display tracking-tight leading-none">{l.label}</span>
                  </span>
                  <span className="text-sm text-[var(--color-muted)] group-hover:text-[var(--color-ink)] transition-colors">
                    Go &rarr;
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  )
}
