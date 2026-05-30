import React, { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ACTIVITIES } from '../data/activities'

// Sticky-driven horizontal scroll. Outer section is N viewports tall;
// inner sticky stage stays in view while the inner track translates -X
// based on scroll progress through the section. No ScrollTrigger pin = no
// DOM mutation = no React unmount conflicts.
export default function Activities() {
  const sectionRef = useRef(null)
  const trackRef = useRef(null)
  const stickyRef = useRef(null)

  useEffect(() => {
    if (!sectionRef.current || !trackRef.current) return
    const ctx = gsap.context(() => {
      let maxX = 0
      const measure = () => {
        if (trackRef.current) maxX = Math.max(0, trackRef.current.scrollWidth - window.innerWidth)
      }
      measure()
      window.addEventListener('resize', measure)

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1.2,
        onUpdate: (self) => {
          if (!trackRef.current) return
          gsap.set(trackRef.current, { x: -self.progress * maxX })
        },
      })

      return () => window.removeEventListener('resize', measure)
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative"
      style={{ height: (ACTIVITIES.length * 80) + 'vh' }}
    >
      <div ref={stickyRef} className="sticky top-0 h-screen w-full overflow-hidden">
        <div className="px-6 sm:px-10 pt-28 pb-10">
          <p className="text-meta mb-4">04 / Adjacent work</p>
          <h2 className="text-display max-w-[36ch] leading-[1.0]">
            What we run beside the houses.
          </h2>
        </div>

        <div ref={trackRef} className="flex gap-6 px-6 sm:px-10 will-change-transform">
          {ACTIVITIES.map((a, i) => (
            <Link
              to={'/activities/' + a.slug}
              key={a.slug}
              className="act-card group capsule-mask relative shrink-0 w-[80vw] sm:w-[58vw] md:w-[46vw] lg:w-[38vw] aspect-[4/3] overflow-hidden block"
            >
              <img src={a.img} alt={a.title} className="absolute inset-0 w-full h-full object-cover will-change-transform" />
              <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/60 pointer-events-none" />

              <span className="pill bg-[var(--color-ink)]/15 backdrop-blur text-[var(--color-ink)] text-xs px-3 py-1 absolute top-5 right-5">
                {a.diff}
              </span>
              <span className="absolute top-5 left-5 text-meta text-[var(--color-ink)]/70">0{i + 1} / 0{ACTIVITIES.length}</span>

              <div className="absolute left-5 right-5 bottom-5 text-[var(--color-ink)]">
                <h3 className="text-section leading-[1.0] tracking-tight drop-shadow-[0_2px_16px_rgba(0,0,0,0.55)]">{a.title}</h3>
                <p className="mt-3 text-sm text-[var(--color-ink)]/85 max-w-[26rem] leading-relaxed">{a.body}</p>
                <div className="mt-4 flex items-center gap-2 text-meta opacity-80 group-hover:opacity-100 group-hover:text-[var(--color-accent)] transition-all">
                  Read more <span className="transition-transform group-hover:translate-x-1">&rarr;</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
