import React, { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { HOUSES } from '../data/houses'
import Footer from '../components/Footer'

export default function Houses() {
  const ref = useRef(null)
  useEffect(() => {
    if (!ref.current) return
    const ctx = gsap.context(() => {
      gsap.from(ref.current.querySelector('.h-title'), { y: 60, opacity: 0, duration: 1.2, ease: 'expo.out', delay: 0.1 })
      gsap.from(ref.current.querySelector('.h-lede'), { y: 30, opacity: 0, duration: 1.0, ease: 'expo.out', delay: 0.3 })

      ref.current.querySelectorAll('.house-card').forEach((card) => {
        const mask = card.querySelector('.card-mask')
        const img = card.querySelector('img')
        const overlay = card.querySelectorAll('.over')

        gsap.set(mask, { clipPath: 'inset(100% 0 0 0)' })
        gsap.set(img, { scale: 1.18 })
        gsap.set(overlay, { opacity: 0, y: 24 })

        ScrollTrigger.create({
          trigger: card,
          start: 'top 78%',
          once: true,
          onEnter: () => {
            const tl = gsap.timeline()
            tl.to(mask, { clipPath: 'inset(0% 0 0 0)', duration: 1.4, ease: 'expo.out' }, 0)
            tl.to(img, { scale: 1.0, duration: 1.6, ease: 'expo.out' }, 0)
            tl.to(overlay, { opacity: 1, y: 0, duration: 1.0, stagger: 0.08, ease: 'expo.out' }, 0.35)
          }
        })

        gsap.fromTo(img, { yPercent: -8 }, { yPercent: 8, ease: 'none',
          scrollTrigger: { trigger: card, start: 'top bottom', end: 'bottom top', scrub: 1.4 } })
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <div ref={ref}>
      <section className="relative px-6 sm:px-10 pt-36 sm:pt-48 pb-24">
        <p className="text-meta mb-6">Open listings · three of about twelve</p>
        <h1 className="h-title text-mega leading-[0.88] tracking-[-0.045em] max-w-[16ch]">
          Listings.
        </h1>
        <p className="h-lede mt-10 max-w-[40rem] text-lede text-[var(--color-muted)] leading-relaxed">
          Three are listed below. The rest are off the page until the right buyer asks. Call or write, and we will tell you what else is open in your market.
        </p>
      </section>

      <section className="px-6 sm:px-10 pb-32 space-y-10 sm:space-y-16">
        {HOUSES.map((h) => (
          <Link
            key={h.slug}
            to={'/houses/' + h.slug}
            className="house-card group relative block capsule-mask aspect-[16/9] overflow-hidden"
          >
            <div className="card-mask absolute inset-0 will-change-[clip-path]">
              <img src={h.img} alt={h.title} className="absolute inset-0 w-full h-[120%] object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-105 will-change-transform" />
              <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-transparent to-black/70" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/35 via-transparent to-transparent" />
            </div>

            <div className="absolute inset-0 p-6 sm:p-10 flex flex-col justify-between text-[var(--color-ink)] pointer-events-none">
              <div className="over flex items-start justify-between">
                <span className="text-meta">{h.n} · {h.location}</span>
                <span className="pill bg-[var(--color-ink)]/15 backdrop-blur px-3 py-1 text-xs">{h.price}</span>
              </div>

              <div className="over flex items-end justify-between gap-6">
                <div className="max-w-[40rem]">
                  <h2 className="text-display leading-[0.95] tracking-tight drop-shadow-[0_2px_24px_rgba(0,0,0,0.55)]">{h.title}</h2>
                  <p className="mt-4 text-sm text-[var(--color-ink)]/90 max-w-[34rem] leading-relaxed">{h.tagline}</p>
                </div>
                <span className="pill bg-[var(--color-ink)] text-[var(--color-bg)] px-5 py-2.5 text-sm flex items-center gap-2 shrink-0 group-hover:bg-[var(--color-accent)] transition-all pointer-events-auto">
                  See the home
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none" className="transition-transform group-hover:translate-x-0.5"><path d="M1 9L9 1M9 1H3M9 1V7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>
                </span>
              </div>
            </div>
          </Link>
        ))}
      </section>

      <Footer />
    </div>
  )
}
