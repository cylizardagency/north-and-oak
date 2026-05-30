import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

/**
 * Animates a number from 0 to `to` when the component scrolls into view.
 * Props: to (number), prefix, suffix, decimals, duration.
 */
export default function CountUp({ to = 100, prefix = '', suffix = '', decimals = 0, duration = 1.8, className = '' }) {
  const ref = useRef(null)
  useEffect(() => {
    if (!ref.current) return
    const obj = { v: 0 }
    const set = () => {
      if (!ref.current) return
      ref.current.textContent = prefix + obj.v.toFixed(decimals) + suffix
    }
    set()
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: ref.current,
        start: 'top 85%',
        once: true,
        onEnter: () => {
          gsap.to(obj, { v: to, duration, ease: 'power3.out', onUpdate: set })
        },
      })
    }, ref)
    return () => ctx.revert()
  }, [to, prefix, suffix, decimals, duration])
  return <span ref={ref} className={'tabular-nums ' + className}>{prefix}0{suffix}</span>
}
