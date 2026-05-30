import React, { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'

const KEY = 'no_splash_seen'

export default function Splash() {
  const [show, setShow] = useState(() => {
    if (typeof window === 'undefined') return false
    return !sessionStorage.getItem(KEY)
  })
  const ref = useRef(null)
  const countRef = useRef(null)
  const northRef = useRef(null)
  const ampRef = useRef(null)
  const oakRef = useRef(null)
  const lineRef = useRef(null)

  useEffect(() => {
    if (!show || !ref.current) return
    document.body.style.overflow = 'hidden'

    const northChars = northRef.current.querySelectorAll('span[data-c]')
    const oakChars = oakRef.current.querySelectorAll('span[data-c]')
    gsap.set([...northChars, ...oakChars], { yPercent: 120, opacity: 0 })
    gsap.set(ampRef.current, { scale: 0.5, opacity: 0, rotate: -30 })
    gsap.set(lineRef.current, { scaleX: 0, transformOrigin: 'left' })

    const counter = { v: 0 }
    const tl = gsap.timeline({
      onComplete: () => {
        document.body.style.overflow = ''
        sessionStorage.setItem(KEY, '1')
        setTimeout(() => setShow(false), 100)
      }
    })
    tl.to(northChars, { yPercent: 0, opacity: 1, duration: 0.9, ease: 'expo.out', stagger: 0.06 }, 0)
    tl.to(ampRef.current, { scale: 1, opacity: 0.6, rotate: 0, duration: 1.0, ease: 'back.out(1.4)' }, 0.25)
    tl.to(oakChars, { yPercent: 0, opacity: 1, duration: 0.9, ease: 'expo.out', stagger: 0.06 }, 0.35)
    tl.to(lineRef.current, { scaleX: 1, duration: 1.6, ease: 'power2.inOut' }, 0.1)
    tl.to(counter, {
      v: 100, duration: 1.6, ease: 'power2.inOut',
      onUpdate: () => { if (countRef.current) countRef.current.textContent = String(Math.round(counter.v)).padStart(3, '0') },
    }, 0.1)
    tl.to(ref.current, { yPercent: -100, duration: 1.2, ease: 'expo.inOut' }, 1.95)

    return () => { document.body.style.overflow = '' }
  }, [show])

  if (!show) return null

  return (
    <div ref={ref} className="fixed inset-0 z-[200] bg-[var(--color-bg)] will-change-transform">
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <div className="text-[clamp(3.5rem,13vw,11rem)] tracking-[-0.04em] leading-none text-[var(--color-ink)] flex items-baseline gap-2 sm:gap-4">
          <span ref={northRef} style={{ overflow: 'hidden' }}>
            {[...'NORTH'].map((c, i) => (
              <span key={i} data-c style={{ display: 'inline-block', whiteSpace: 'pre' }}>{c}</span>
            ))}
          </span>
          <span ref={ampRef} className="text-serif text-[0.78em] translate-y-[-0.04em] inline-block">&amp;</span>
          <span ref={oakRef} style={{ overflow: 'hidden' }}>
            {[...'OAK'].map((c, i) => (
              <span key={i} data-c style={{ display: 'inline-block', whiteSpace: 'pre' }}>{c}</span>
            ))}
          </span>
        </div>
      </div>
      <div className="absolute bottom-10 left-10 right-10">
        <div ref={lineRef} className="h-px bg-[var(--color-accent)] mb-4 origin-left" />
        <div className="flex items-end justify-between text-meta">
          <span>Homes worth keeping</span>
          <span ref={countRef} className="tabular-nums">000</span>
        </div>
      </div>
    </div>
  )
}
