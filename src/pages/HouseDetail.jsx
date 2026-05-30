import React, { useEffect, useRef } from 'react'
import { Link, useParams, Navigate } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { findHouse, HOUSES } from '../data/houses'
import Footer from '../components/Footer'

export default function HouseDetail() {
  const { slug } = useParams()
  const house = findHouse(slug)
  const ref = useRef(null)
  const heroImgRef = useRef(null)

  useEffect(() => {
    if (!ref.current || !house) return
    const ctx = gsap.context(() => {
      const chars = ref.current.querySelectorAll('.hd-title span[data-c]')
      gsap.from(chars, { yPercent: 110, opacity: 0, stagger: 0.025, duration: 1.2, ease: 'expo.out', delay: 0.3 })
      gsap.from(ref.current.querySelectorAll('.hd-meta'), { y: 24, opacity: 0, stagger: 0.08, duration: 0.9, ease: 'expo.out', delay: 0.6 })

      // Hero image parallax + scale-in
      gsap.fromTo(heroImgRef.current, { scale: 1.18 }, { scale: 1.0, duration: 2.2, ease: 'expo.out' })
      gsap.to(heroImgRef.current, {
        yPercent: -10, scale: 1.05, ease: 'none',
        scrollTrigger: { trigger: ref.current.querySelector('.hd-hero'), start: 'top top', end: 'bottom top', scrub: 1.2 },
      })

      gsap.from(ref.current.querySelectorAll('.spec'), { y: 24, opacity: 0, stagger: 0.06, duration: 0.7, ease: 'power3.out',
        scrollTrigger: { trigger: ref.current.querySelector('.specs'), start: 'top 78%', once: true } })

      gsap.from(ref.current.querySelectorAll('.long-line'), {
        y: 30, opacity: 0, duration: 1.0, stagger: 0.08, ease: 'expo.out',
        scrollTrigger: { trigger: ref.current.querySelector('.long-copy'), start: 'top 70%', once: true },
      })

      gsap.from(ref.current.querySelectorAll('.gallery-item'), { y: 80, opacity: 0, stagger: 0.12, duration: 1.2, ease: 'expo.out',
        scrollTrigger: { trigger: ref.current.querySelector('.gallery'), start: 'top 80%', once: true } })

      // gallery image parallax
      ref.current.querySelectorAll('.gallery-item img').forEach((img) => {
        gsap.fromTo(img, { yPercent: -8 }, { yPercent: 8, ease: 'none',
          scrollTrigger: { trigger: img.closest('.gallery-item'), start: 'top bottom', end: 'bottom top', scrub: 1.3 },
        })
      })

      // Other capsules card images
      ref.current.querySelectorAll('.other-card img').forEach((img) => {
        gsap.fromTo(img, { yPercent: -8 }, { yPercent: 8, ease: 'none',
          scrollTrigger: { trigger: img.closest('.other-card'), start: 'top bottom', end: 'bottom top', scrub: 1.3 },
        })
      })
    }, ref)
    return () => ctx.revert()
  }, [house])

  if (!house) return <Navigate to="/houses" replace />

  const otherHouses = HOUSES.filter((h) => h.slug !== house.slug)

  return (
    <div ref={ref}>
      {/* Hero band */}
      <section className="hd-hero relative h-[92vh] min-h-[640px] w-full overflow-hidden">
        <img ref={heroImgRef} src={house.img} alt={house.title} className="absolute inset-0 w-full h-full object-cover will-change-transform" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/75" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/25 via-transparent to-transparent" />

        <div className="relative h-full flex flex-col justify-end p-6 sm:p-12">
          <p className="hd-meta text-meta mb-4">{house.n} · {house.location}</p>
          <h1 className="hd-title text-mega leading-[0.88] tracking-[-0.045em] max-w-[18ch]" style={{ overflow: 'hidden' }}>
            {[...house.title].map((c, i) => (
              <span key={i} data-c style={{ display: 'inline-block', whiteSpace: 'pre' }}>{c}</span>
            ))}
          </h1>
          <p className="hd-meta mt-6 max-w-[34rem] text-lede leading-[1.2] text-[var(--color-ink)]/95">{house.tagline}</p>
          <div className="hd-meta mt-10 flex flex-wrap gap-3 text-meta">
            <span className="pill hairline-muted px-4 py-2">{house.price}</span>
            <span className="pill hairline-muted px-4 py-2">{house.specs[0]?.[1]}</span>
            <span className="pill hairline-muted px-4 py-2">{house.specs[2]?.[1]}</span>
          </div>
        </div>
      </section>

      {/* Long copy + specs */}
      <section className="px-6 sm:px-12 py-36 grid grid-cols-12 gap-8 long-copy">
        <div className="col-span-12 sm:col-span-7">
          <p className="text-meta mb-8">About this residence</p>
          <p className="text-section leading-[1.22] tracking-tight max-w-[42rem]">
            {house.long.split('. ').map((s, i, arr) => (
              <span key={i} className="long-line inline">{s}{i < arr.length - 1 ? '. ' : ''}</span>
            ))}
          </p>
          <Link to="/reserve" className="mt-14 inline-flex items-center gap-3 pill bg-[var(--color-ink)] text-[var(--color-bg)] px-6 py-3 text-sm hover:bg-[var(--color-accent)] transition-colors">
            Inquire privately
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M1 11L11 1M11 1H4M11 1V8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>
          </Link>
        </div>

        <aside className="col-span-12 sm:col-span-4 sm:col-start-9">
          <p className="text-meta mb-5">Specifications</p>
          <dl className="specs space-y-0 border-t border-[var(--color-line)]">
            {house.specs.map(([k, v]) => (
              <div key={k} className="spec flex justify-between py-4 border-b border-[var(--color-line)] text-sm">
                <dt className="text-[var(--color-muted)]">{k}</dt>
                <dd className="text-right">{v}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </section>

      {/* Gallery */}
      <section className="px-6 sm:px-12 pb-32 gallery">
        <p className="text-meta mb-6">Gallery</p>
        <div className="grid grid-cols-12 gap-4 sm:gap-6">
          {house.gallery.map((src, i) => (
            <div key={i} className={`gallery-item capsule-mask overflow-hidden ${i === 0 ? 'col-span-12 sm:col-span-8 aspect-[16/10]' : 'col-span-6 sm:col-span-4 aspect-[4/5]'}`}>
              <img src={src} alt={`${house.title} interior ${i + 1}`} className="w-full h-[115%] object-cover will-change-transform" />
            </div>
          ))}
        </div>
      </section>

      {/* Other residences */}
      <section className="px-6 sm:px-12 pb-32">
        <p className="text-meta mb-6">Other residences</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {otherHouses.map((h) => (
            <Link key={h.slug} to={'/houses/' + h.slug} className="other-card group relative capsule-mask aspect-[4/3] overflow-hidden block">
              <img src={h.img} alt={h.title} className="absolute inset-0 w-full h-[115%] object-cover transition-transform duration-[1.2s] group-hover:scale-105 will-change-transform" />
              <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/65" />
              <div className="absolute inset-0 p-6 flex flex-col justify-between text-[var(--color-ink)]">
                <span className="text-meta">{h.n}</span>
                <div>
                  <h3 className="text-section leading-[0.95] drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)]">{h.title}</h3>
                  <p className="mt-2 text-sm text-[var(--color-ink)]/85">{h.price}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  )
}
