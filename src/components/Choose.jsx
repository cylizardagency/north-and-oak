import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const PILLS = ['Discreet listings', 'Buyer representation', 'Property care', 'Interior styling', 'Off-market', 'In-house team']

export default function Choose() {
  const ref = useRef(null)
  useEffect(() => {
    if (!ref.current) return
    const ctx = gsap.context(() => {
      gsap.from(ref.current.querySelectorAll('.pill-tag'), {
        opacity: 0, y: 22, duration: 0.8, stagger: 0.07, ease: 'expo.out',
        scrollTrigger: { trigger: ref.current.querySelector('.pill-rail'), start: 'top 80%', once: true },
      })
      gsap.from(ref.current.querySelectorAll('.choose-title .word'), {
        opacity: 0, y: 40, duration: 1.2, stagger: 0.08, ease: 'expo.out',
        scrollTrigger: { trigger: ref.current, start: 'top 75%', once: true },
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  const title = 'What we do.'.split(' ')

  return (
    <section ref={ref} className="relative px-6 sm:px-10 pt-8 pb-44">
      <h2 className="choose-title text-display max-w-[28ch] leading-[0.98] tracking-tight">
        {title.map((w, i) => (
          <span key={i} className="word inline-block mr-[0.22em]">{w}</span>
        ))}
      </h2>

      <div className="mt-12 grid grid-cols-12 gap-8 items-start">
        <div className="col-span-12 sm:col-span-4">
          <p className="text-base text-[var(--color-muted)] max-w-[26rem] leading-relaxed">
            We sell homes, we help buyers find homes, and we look after both groups of clients well past the closing date. The team is intentionally small. The relationships are intentionally long.
          </p>
        </div>
        <div className="col-span-12 sm:col-span-7 sm:col-start-6">
          <p className="text-meta mb-5">Everything we run is one of these</p>
          <ul className="pill-rail flex flex-wrap gap-2 max-w-[36rem]">
            {PILLS.map((p) => (
              <li key={p}>
                <span className="pill-tag inline-flex pill hairline-muted px-4 py-2 text-sm text-[var(--color-ink)] bg-transparent hover:bg-[var(--color-ink)]/5 transition-colors">
                  {p}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
