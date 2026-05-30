import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export default function Quote() {
  const ref = useRef(null)

  useEffect(() => {
    if (!ref.current) return
    const ctx = gsap.context(() => {
      gsap.from(ref.current.querySelectorAll('.q-line'), {
        opacity: 0,
        y: 30,
        duration: 1.1,
        stagger: 0.1,
        ease: 'expo.out',
        scrollTrigger: { trigger: ref.current, start: 'top 75%', once: true },
      })
      gsap.from(ref.current.querySelector('.q-cite'), {
        opacity: 0,
        y: 14,
        duration: 0.9,
        delay: 0.4,
        ease: 'power3.out',
        scrollTrigger: { trigger: ref.current, start: 'top 75%', once: true },
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} className="relative px-6 sm:px-10 pb-32 pt-8">
      <div className="grid grid-cols-12 gap-8">
        <div className="col-span-12 sm:col-span-7">
          <p className="text-serif text-section leading-[1.15] tracking-tight max-w-[34rem] text-[var(--color-ink)]">
            <span className="q-line block">A house finds you</span>
            <span className="q-line block">if it is the right one.</span>
          </p>
          <p className="q-cite text-meta mt-6">A note from a client, six months after closing</p>
        </div>
      </div>
      <div className="mt-24 hairline-muted border-t pt-6 flex items-center justify-between text-meta">
        <span>02 / Current listings</span>
        <span>Three of about twelve</span>
      </div>
    </section>
  )
}
