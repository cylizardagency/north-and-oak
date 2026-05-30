import React, { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const HERO_IMG = 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2600&q=85'

export default function Hero() {
  const wordRef = useRef(null)
  const ampRef = useRef(null)
  const subRef = useRef(null)
  const imgRef = useRef(null)
  const taglineRef = useRef(null)
  const introRef = useRef(null)
  const sectionRef = useRef(null)

  useEffect(() => {
    const northChars = wordRef.current?.querySelectorAll('span[data-c]') || []
    const oakChars = subRef.current?.querySelectorAll('span[data-c]') || []

    // Stronger entry: blur + scale + char rotation
    gsap.set(imgRef.current, { scale: 1.25, opacity: 0, filter: 'brightness(0.4) blur(12px)' })
    gsap.set([...northChars, ...oakChars], { yPercent: 120, opacity: 0, rotate: 4 })
    gsap.set(ampRef.current, { scale: 0.4, opacity: 0, rotate: -25 })
    gsap.set([taglineRef.current, introRef.current], { y: 28, opacity: 0 })

    const tl = gsap.timeline({ delay: 0.25 })
    tl.to(imgRef.current, { scale: 1.04, opacity: 1, filter: 'brightness(1) blur(0px)', duration: 2.2, ease: 'expo.out' }, 0)
    tl.to(northChars, { yPercent: 0, opacity: 1, rotate: 0, duration: 1.3, ease: 'expo.out', stagger: 0.035 }, 0.25)
    tl.to(ampRef.current, { scale: 1, opacity: 0.6, rotate: 0, duration: 1.4, ease: 'back.out(1.4)' }, 0.5)
    tl.to(oakChars, { yPercent: 0, opacity: 1, rotate: 0, duration: 1.3, ease: 'expo.out', stagger: 0.035 }, 0.6)
    tl.to(taglineRef.current, { y: 0, opacity: 1, duration: 1.1, ease: 'power3.out' }, 1.0)
    tl.to(introRef.current, { y: 0, opacity: 0.95, duration: 1.1, ease: 'power3.out' }, 1.15)

    const ctx = gsap.context(() => {
      gsap.to(imgRef.current, {
        yPercent: -10, scale: 1.12, ease: 'none',
        scrollTrigger: { trigger: sectionRef.current, start: 'top top', end: 'bottom top', scrub: 1.2 },
      })
      gsap.to([wordRef.current, ampRef.current, subRef.current], {
        yPercent: 38, ease: 'none',
        scrollTrigger: { trigger: sectionRef.current, start: 'top top', end: 'bottom top', scrub: 1.2 },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const word = 'NORTH'
  const sub = 'OAK'
  return (
    <section ref={sectionRef} id="top" className="relative h-screen min-h-[760px] w-full overflow-hidden px-5 sm:px-8 pt-20 pb-6">
      <div className="absolute inset-x-5 sm:inset-x-8 top-20 bottom-6">
        <div className="capsule-mask relative w-full h-full">
          <img
            ref={imgRef}
            src={HERO_IMG}
            alt="A modern residence at dusk, lit from within"
            className="will-change-transform"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-black/75 pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent pointer-events-none" />
        </div>
      </div>

      <div className="absolute left-3 sm:left-6 top-[64px] sm:top-[80px] pointer-events-none select-none mix-blend-difference text-[var(--color-ink)]" style={{ overflow: 'visible' }}>
        <h1 className="text-mega leading-[0.84] flex items-baseline flex-wrap" style={{ overflow: 'visible' }}>
          <span ref={wordRef} className="inline-block" style={{ overflow: 'hidden' }}>
            {[...word].map((c, i) => (
              <span key={i} data-c style={{ display: 'inline-block', whiteSpace: 'pre' }}>{c}</span>
            ))}
          </span>
          <span ref={ampRef} className="inline-block text-serif px-2 sm:px-3 text-[0.85em] translate-y-[-0.05em]">&amp;</span>
          <span ref={subRef} className="inline-block" style={{ overflow: 'hidden' }}>
            {[...sub].map((c, i) => (
              <span key={i} data-c style={{ display: 'inline-block', whiteSpace: 'pre' }}>{c}</span>
            ))}
          </span>
        </h1>
      </div>

      <div ref={taglineRef} className="absolute left-6 sm:left-10 bottom-10 max-w-[24rem] z-10">
        <p className="text-meta mb-3">A real estate firm, since 2009</p>
        <p className="text-lede leading-[1.18]">
          Homes worth keeping.
        </p>
      </div>

      <div ref={introRef} className="absolute right-6 sm:right-12 bottom-10 max-w-[22rem] z-10 text-right">
        <p className="text-sm text-[var(--color-ink)]/85 leading-relaxed">
          A small firm representing a small number of houses. Greenwich, Carmel, Park City, the Hudson Valley.
        </p>
        <Link to="/houses" className="mt-4 inline-flex items-center gap-2 text-sm text-[var(--color-accent)] hover:gap-3 transition-all">
          See current listings
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M1 11L11 1M11 1H4M11 1V8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>
        </Link>
      </div>

      <div className="absolute left-1/2 -translate-x-1/2 bottom-24 text-meta opacity-60 z-10 hidden sm:block">
        Scroll <span className="inline-block ml-1 animate-pulse">&darr;</span>
      </div>
    </section>
  )
}
