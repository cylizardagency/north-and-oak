import React, { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { HOUSES } from '../data/houses'

// Uses native position: sticky instead of ScrollTrigger pin to avoid React unmount issues.
export default function Showcase() {
  const sectionRef = useRef(null)
  const stickyRef = useRef(null)
  const slidesRef = useRef([])

  useEffect(() => {
    if (!sectionRef.current) return
    const slides = slidesRef.current.filter(Boolean)
    if (!slides.length) return

    const ctx = gsap.context(() => {
      slides.forEach((s, i) => gsap.set(s, { opacity: i === 0 ? 1 : 0 }))

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1.0,
        onUpdate: (self) => {
          const p = self.progress
          const n = slides.length
          slides.forEach((slide, i) => {
            const segStart = i / n
            const segEnd = (i + 1) / n
            let opacity
            if (p < segStart - 0.06) opacity = 0
            else if (p > segEnd + 0.06) opacity = 0
            else if (p >= segStart && p <= segEnd) opacity = 1
            else if (p < segStart) opacity = (p - (segStart - 0.06)) / 0.06
            else opacity = 1 - (p - segEnd) / 0.06
            gsap.set(slide, { opacity: gsap.utils.clamp(0, 1, opacity) })

            const imgWrap = slide.querySelector('.stage-img-wrap')
            if (imgWrap) {
              const localProgress = gsap.utils.clamp(0, 1, (p - segStart) / (1 / n))
              gsap.set(imgWrap, { scale: 1.0 + localProgress * 0.06 })
              const inner = imgWrap.querySelector('img')
              if (inner) gsap.set(inner, { yPercent: -4 + localProgress * 4 })
            }

            const ghost = slide.querySelector('.ghost-mark')
            if (ghost) gsap.set(ghost, { x: -p * 1200 + (i * 600) })
          })
        },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative bg-[var(--color-bg)]"
      style={{ height: (HOUSES.length * 100) + 'vh' }}
    >
      <div ref={stickyRef} className="sticky top-0 h-screen w-full overflow-hidden">
        <div className="absolute left-6 sm:left-10 top-24 z-20 text-meta">Featured residences</div>
        <div className="absolute right-6 sm:right-10 top-24 z-20 text-meta">{HOUSES.length} listings</div>

        <div className="absolute inset-0">
          {HOUSES.map((c, i) => (
            <div
              key={c.slug}
              ref={(el) => (slidesRef.current[i] = el)}
              className="absolute inset-0 px-6 sm:px-10 pt-36 pb-28"
            >
              <div className="stage-img-wrap relative h-full w-full capsule-mask">
                <img src={c.img} alt={c.title} className="w-full h-full object-cover will-change-transform" />
                <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-transparent to-black/65 pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-r from-black/35 via-transparent to-transparent pointer-events-none" />

                <div className="ghost-mark absolute left-0 right-0 top-1/2 -translate-y-1/2 text-[18vw] leading-none text-[var(--color-ink)]/8 tracking-[-0.04em] whitespace-nowrap pointer-events-none select-none">
                  {(c.ghost + ' ').repeat(8)}
                </div>

                <div className="absolute left-6 sm:left-10 bottom-8 sm:bottom-10 max-w-[60%] text-[var(--color-ink)]">
                  <p className="text-meta mb-3">{c.n} · {c.location}</p>
                  <h3 className="text-display leading-[0.96] tracking-tight drop-shadow-[0_2px_24px_rgba(0,0,0,0.55)]">{c.title}</h3>
                  <p className="mt-4 text-sm text-[var(--color-ink)]/85 max-w-[26rem] leading-relaxed">{c.desc}</p>
                  <Link
                    to={'/houses/' + c.slug}
                    className="mt-6 inline-flex items-center gap-2 pill bg-[var(--color-ink)] text-[var(--color-bg)] px-5 py-2.5 text-sm hover:bg-[var(--color-accent)]"
                  >
                    View residence
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M1 9L9 1M9 1H3M9 1V7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>
                  </Link>
                </div>

                <div className="absolute right-6 sm:right-10 bottom-8 sm:bottom-10 text-right text-[var(--color-ink)]">
                  <p className="text-meta mb-1">Price</p>
                  <p className="text-section leading-none">{c.price.replace('Price on request', 'POA')}</p>
                </div>

                <div className="absolute right-6 sm:right-10 top-1/2 -translate-y-1/2 text-meta text-[var(--color-ink)]/70 rotate-90 origin-right">
                  Scroll &darr;
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="absolute bottom-24 left-1/2 -translate-x-1/2 z-20 text-meta text-[var(--color-ink)]/60 pointer-events-none">
          Drag your scroll to explore
        </div>
      </div>
    </section>
  )
}
