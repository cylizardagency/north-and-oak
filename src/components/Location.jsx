import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import CountUp from './CountUp'

const PLACES = ['Greenwich', 'Carmel', 'Park City', 'Hudson Valley', 'Aspen', 'Litchfield County', 'Pasadena', 'Northern Westchester', 'Marin', 'Charleston']

export default function Location() {
  const ref = useRef(null)
  const trackRef = useRef(null)
  const trackInnerRef = useRef(null)

  useEffect(() => {
    if (!ref.current) return
    const ctx = gsap.context(() => {
      gsap.from(ref.current.querySelectorAll('.loc-word'), {
        opacity: 0.12, y: 20, stagger: 0.04, ease: 'expo.out', duration: 1.0,
        scrollTrigger: { trigger: ref.current, start: 'top 75%', once: true },
      })
      gsap.from(ref.current.querySelectorAll('.fact'), {
        opacity: 0, y: 30, stagger: 0.1, duration: 1.0, ease: 'expo.out',
        scrollTrigger: { trigger: ref.current.querySelector('.facts'), start: 'top 80%', once: true },
      })
    }, ref)

    let baseSpeed = -0.5
    let dynamicSpeed = baseSpeed
    let x = 0
    let last = performance.now()
    let trackWidth = 0
    const measure = () => {
      if (trackInnerRef.current) trackWidth = trackInnerRef.current.scrollWidth / 2
    }
    measure()
    window.addEventListener('resize', measure)

    let prevScrollY = window.scrollY
    let velocity = 0
    const onScroll = () => {
      const y = window.scrollY
      velocity = y - prevScrollY
      prevScrollY = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })

    let raf = 0
    const loop = (now) => {
      const dt = Math.min(50, now - last)
      last = now
      const boost = velocity * 0.3
      const target = baseSpeed + boost
      dynamicSpeed += (target - dynamicSpeed) * 0.08
      velocity *= 0.85
      x += dynamicSpeed * (dt / 16.67)
      if (trackWidth > 0) {
        if (x <= -trackWidth) x += trackWidth
        if (x >= 0) x -= trackWidth
      }
      if (trackInnerRef.current) trackInnerRef.current.style.transform = `translate3d(${x}px,0,0)`
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)

    return () => {
      ctx.revert()
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', measure)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  const words = 'Four markets. We know the streets and we know the owners.'.split(' ')

  return (
    <section ref={ref} className="relative px-6 sm:px-10 py-44">
      <p className="text-meta mb-10 text-center">03 / Where we work</p>
      <h2 className="text-display max-w-[55rem] mx-auto leading-[1.05] tracking-tight text-center">
        {words.map((w, i) => (
          <span key={i} className="loc-word inline-block mr-[0.22em]">{w}</span>
        ))}
      </h2>

      <div ref={trackRef} className="mt-20 overflow-hidden hairline-muted border-y py-5">
        <div ref={trackInnerRef} className="flex whitespace-nowrap text-section text-[var(--color-ink)] tracking-tight will-change-transform">
          {[...PLACES, ...PLACES].map((p, i) => (
            <span key={i} className="flex items-center gap-12 pr-12">
              {p}
              <span className="text-[var(--color-accent)]">&bull;</span>
            </span>
          ))}
        </div>
      </div>

      <div className="facts mt-20 grid grid-cols-2 sm:grid-cols-4 gap-8 max-w-5xl mx-auto text-center">
        <div className="fact">
          <p className="text-display leading-none text-[var(--color-accent)]">
            <CountUp to={16} />
            <span className="text-section">y</span>
          </p>
          <p className="text-meta mt-3">Years in the trade</p>
        </div>
        <div className="fact">
          <p className="text-display leading-none">
            <CountUp to={2.1} decimals={1} prefix="$" />
            <span className="text-section">B</span>
          </p>
          <p className="text-meta mt-3">Closed since 2009</p>
        </div>
        <div className="fact">
          <p className="text-display leading-none">
            <CountUp to={98.4} decimals={1} suffix="%" />
          </p>
          <p className="text-meta mt-3">List-to-sale ratio</p>
        </div>
        <div className="fact">
          <p className="text-display leading-none">
            <CountUp to={11} />
          </p>
          <p className="text-meta mt-3">People on the team</p>
        </div>
      </div>
    </section>
  )
}
