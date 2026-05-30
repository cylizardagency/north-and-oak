import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const IMG_A = 'https://images.unsplash.com/photo-1600573472556-e636c2acda88?auto=format&fit=crop&w=1400&q=85'
const IMG_B = 'https://images.unsplash.com/photo-1600585152915-d208bec867a1?auto=format&fit=crop&w=1400&q=85'

export default function Welcome() {
  const ref = useRef(null)

  useEffect(() => {
    if (!ref.current) return
    const ctx = gsap.context(() => {
      const lines = ref.current.querySelectorAll('.reveal-word')
      gsap.set(lines, { opacity: 0.15, y: 12 })
      ScrollTrigger.create({
        trigger: ref.current,
        start: 'top 75%',
        end: 'top -5%',
        scrub: 1.4,
        onUpdate: (self) => {
          const p = self.progress
          lines.forEach((el, i) => {
            const localStart = i / lines.length * 0.8
            const localEnd = localStart + 0.22
            const local = gsap.utils.clamp(0, 1, (p - localStart) / (localEnd - localStart))
            gsap.set(el, { opacity: 0.15 + local * 0.85, y: 12 - local * 12 })
          })
        },
      })
      gsap.to(ref.current.querySelectorAll('.welcome-img'), {
        yPercent: -10, ease: 'none',
        scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: 1.0 },
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  const sentence = 'A small firm. About a dozen listings at a time. The same agent from the first showing through closing, and again the next time you call.'.split(' ')

  return (
    <section ref={ref} className="relative px-6 sm:px-10 pt-40 pb-28 min-h-[90vh]">
      <p className="text-meta mb-10">01 / The firm</p>
      <h2 className="text-display max-w-[55rem] leading-[1.05] tracking-tight">
        {sentence.map((w, i) => (
          <span key={i} className="reveal-word inline-block mr-[0.22em]">{w}</span>
        ))}
      </h2>

      <div className="mt-24 grid grid-cols-12 gap-6 items-end">
        <div className="welcome-img capsule-mask col-span-6 sm:col-span-4 aspect-[4/3] overflow-hidden">
          <img src={IMG_A} alt="Interior of a recent NORTH & OAK listing" className="w-full h-full object-cover" />
        </div>
        <div className="welcome-img capsule-mask col-span-6 sm:col-span-4 aspect-[4/3] overflow-hidden">
          <img src={IMG_B} alt="Kitchen detail, Linden House" className="w-full h-full object-cover" />
        </div>
        <div className="hidden sm:block col-span-4 pb-3">
          <p className="text-meta leading-relaxed">Linden House.</p>
          <p className="text-meta leading-relaxed text-[var(--color-muted)] mt-1">Living room and kitchen, after the 2023 restoration.</p>
        </div>
      </div>
    </section>
  )
}
