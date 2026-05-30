import React, { useEffect, useRef } from 'react'
import { Link, useParams, Navigate } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { findActivity, ACTIVITIES } from '../data/activities'
import Footer from '../components/Footer'

export default function ActivityDetail() {
  const { slug } = useParams()
  const item = findActivity(slug)
  const ref = useRef(null)
  const heroImgRef = useRef(null)

  useEffect(() => {
    if (!ref.current || !item) return
    const ctx = gsap.context(() => {
      const chars = ref.current.querySelectorAll('.ad-title span[data-c]')
      gsap.from(chars, { yPercent: 110, opacity: 0, stagger: 0.025, duration: 1.2, ease: 'expo.out', delay: 0.3 })
      gsap.from(ref.current.querySelectorAll('.ad-meta'), { y: 24, opacity: 0, stagger: 0.08, duration: 0.9, ease: 'expo.out', delay: 0.6 })
      gsap.fromTo(heroImgRef.current, { scale: 1.18 }, { scale: 1.0, duration: 2.2, ease: 'expo.out' })
      gsap.to(heroImgRef.current, { yPercent: -10, scale: 1.05, ease: 'none',
        scrollTrigger: { trigger: ref.current.querySelector('.ad-hero'), start: 'top top', end: 'bottom top', scrub: 1.2 } })
      gsap.from(ref.current.querySelectorAll('.includes li'), { y: 18, opacity: 0, stagger: 0.06, duration: 0.6, ease: 'power3.out',
        scrollTrigger: { trigger: ref.current.querySelector('.includes'), start: 'top 80%', once: true } })
    }, ref)
    return () => ctx.revert()
  }, [item])

  if (!item) return <Navigate to="/activities" replace />

  const others = ACTIVITIES.filter((a) => a.slug !== item.slug).slice(0, 3)

  return (
    <div ref={ref}>
      <section className="ad-hero relative h-[78vh] min-h-[560px] w-full overflow-hidden">
        <img ref={heroImgRef} src={item.img} alt={item.title} className="absolute inset-0 w-full h-full object-cover will-change-transform" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/75" />
        <div className="relative h-full flex flex-col justify-end p-6 sm:p-12">
          <p className="ad-meta text-meta mb-4">Lifestyle · {item.duration}</p>
          <h1 className="ad-title text-mega leading-[0.88] tracking-[-0.045em] max-w-[18ch]" style={{ overflow: 'hidden' }}>
            {[...item.title].map((c, i) => (
              <span key={i} data-c style={{ display: 'inline-block', whiteSpace: 'pre' }}>{c}</span>
            ))}
          </h1>
          <p className="ad-meta mt-6 max-w-[34rem] text-lede leading-[1.2] text-[var(--color-ink)]/95">{item.body}</p>
        </div>
      </section>

      <section className="px-6 sm:px-12 py-32 grid grid-cols-12 gap-8">
        <div className="col-span-12 sm:col-span-7">
          <p className="text-meta mb-6">About this service</p>
          <p className="text-section leading-[1.22] tracking-tight max-w-[42rem]">{item.long}</p>
          <Link to="/contact" className="mt-12 inline-flex items-center gap-3 pill bg-[var(--color-ink)] text-[var(--color-bg)] px-6 py-3 text-sm hover:bg-[var(--color-accent)] transition-colors">
            Request this service
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M1 11L11 1M11 1H4M11 1V8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>
          </Link>
        </div>

        <aside className="col-span-12 sm:col-span-4 sm:col-start-9 includes">
          <p className="text-meta mb-5">Included</p>
          <ul className="space-y-3 text-sm">
            {item.includes.map((x) => (
              <li key={x} className="flex items-start gap-3">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-[var(--color-accent)] mt-2 shrink-0" />
                {x}
              </li>
            ))}
          </ul>
          <p className="mt-8 text-meta">Investment</p>
          <p className="text-section">{item.price}</p>
        </aside>
      </section>

      <section className="px-6 sm:px-12 pb-32">
        <p className="text-meta mb-6">Other services</p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {others.map((a, i) => (
            <Link key={a.slug} to={'/activities/' + a.slug} className="group relative capsule-mask aspect-[4/3] overflow-hidden block">
              <img src={a.img} alt={a.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.2s] group-hover:scale-105 will-change-transform" />
              <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/65" />
              <div className="absolute inset-0 p-6 flex flex-col justify-between text-[var(--color-ink)]">
                <span className="text-meta">0{i + 1}</span>
                <h3 className="text-section leading-[0.98] drop-shadow-[0_2px_12px_rgba(0,0,0,0.5)] max-w-[16ch]">{a.title}</h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  )
}
