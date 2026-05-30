import React, { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ACTIVITIES } from '../data/activities'
import Footer from '../components/Footer'

export default function Activities() {
  const ref = useRef(null)
  useEffect(() => {
    if (!ref.current) return
    const ctx = gsap.context(() => {
      gsap.from(ref.current.querySelector('.a-title'), { y: 60, opacity: 0, duration: 1.2, ease: 'expo.out', delay: 0.1 })
      gsap.from(ref.current.querySelector('.a-lede'), { y: 30, opacity: 0, duration: 1.0, ease: 'expo.out', delay: 0.3 })

      ref.current.querySelectorAll('.act-row').forEach((row, i) => {
        const mask = row.querySelector('.row-img')
        const img = row.querySelector('img')
        const text = row.querySelector('.row-text')
        gsap.set(mask, { clipPath: i % 2 === 0 ? 'inset(0 100% 0 0)' : 'inset(0 0 0 100%)' })
        gsap.set(img, { scale: 1.18 })
        gsap.set(text, { y: 40, opacity: 0 })
        ScrollTrigger.create({
          trigger: row,
          start: 'top 80%',
          once: true,
          onEnter: () => {
            const tl = gsap.timeline()
            tl.to(mask, { clipPath: 'inset(0 0 0 0)', duration: 1.4, ease: 'expo.out' }, 0)
            tl.to(img, { scale: 1.0, duration: 1.6, ease: 'expo.out' }, 0)
            tl.to(text, { y: 0, opacity: 1, duration: 1.0, ease: 'expo.out' }, 0.3)
          },
        })

        gsap.fromTo(img, { yPercent: -8 }, { yPercent: 8, ease: 'none',
          scrollTrigger: { trigger: row, start: 'top bottom', end: 'bottom top', scrub: 1.3 } })
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <div ref={ref}>
      <section className="px-6 sm:px-10 pt-36 sm:pt-48 pb-20">
        <p className="text-meta mb-6">04 / Services</p>
        <h1 className="a-title text-mega leading-[0.88] tracking-[-0.045em] max-w-[14ch]">
          Four services.
        </h1>
        <p className="a-lede mt-10 max-w-[42rem] text-lede text-[var(--color-muted)] leading-relaxed">
          The work that shapes a long client relationship. Sales, buyer representation, property care between visits, and an in-house design team for the homes we sell.
        </p>
      </section>

      <section className="px-6 sm:px-10 pb-32 space-y-12 sm:space-y-20">
        {ACTIVITIES.map((a, i) => (
          <Link key={a.slug} to={'/activities/' + a.slug} className={'act-row group grid grid-cols-12 gap-6 sm:gap-10 items-center ' + (i % 2 === 1 ? 'sm:[direction:rtl]' : '')}>
            <div className="row-img col-span-12 sm:col-span-7 capsule-mask aspect-[16/10] relative overflow-hidden will-change-[clip-path] [direction:ltr]">
              <img src={a.img} alt={a.title} className="absolute inset-0 w-full h-[115%] object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-105 will-change-transform" />
              <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-transparent to-black/55" />
              <span className="absolute top-5 right-5 pill bg-[var(--color-ink)]/15 backdrop-blur px-3 py-1 text-xs text-[var(--color-ink)]">{a.diff}</span>
            </div>
            <div className="row-text col-span-12 sm:col-span-5 [direction:ltr]">
              <p className="text-meta mb-3">0{i + 1} / {a.duration}</p>
              <h2 className="text-display leading-[0.98] tracking-tight max-w-[18ch]">{a.title}</h2>
              <p className="mt-5 text-sm text-[var(--color-muted)] leading-relaxed max-w-[28rem]">{a.body}</p>
              <div className="mt-6 inline-flex items-center gap-2 text-sm group-hover:text-[var(--color-accent)] transition-colors">
                Read more
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none" className="transition-transform group-hover:translate-x-1"><path d="M1 9L9 1M9 1H3M9 1V7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>
              </div>
            </div>
          </Link>
        ))}
      </section>

      <Footer />
    </div>
  )
}
