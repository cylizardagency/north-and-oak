import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

/**
 * Splits a string into characters wrapped in spans. Returns array of chars.
 */
export function splitChars(str) {
  return [...str].map((c, i) => (
    <span key={i} aria-hidden="true" style={{ display: 'inline-block', whiteSpace: 'pre' }}>
      {c}
    </span>
  ))
}

export function useCharReveal(selector, opts = {}) {
  const ref = useRef(null)
  useEffect(() => {
    if (!ref.current) return
    const chars = ref.current.querySelectorAll(selector)
    if (!chars.length) return
    gsap.set(chars, { yPercent: 110, opacity: 0 })
    const ctx = gsap.context(() => {
      gsap.to(chars, {
        yPercent: 0,
        opacity: 1,
        duration: 1.1,
        ease: 'expo.out',
        stagger: opts.stagger ?? 0.025,
        delay: opts.delay ?? 0.15,
      })
    }, ref)
    return () => ctx.revert()
  }, [selector, opts.delay, opts.stagger])
  return ref
}

export function useLineReveal(selector, opts = {}) {
  const ref = useRef(null)
  useEffect(() => {
    if (!ref.current) return
    const lines = ref.current.querySelectorAll(selector)
    if (!lines.length) return
    lines.forEach((line) => {
      const inner = line.querySelector(':scope > span') || line
      gsap.set(inner, { yPercent: 100 })
    })
    const ctx = gsap.context(() => {
      lines.forEach((line, i) => {
        const inner = line.querySelector(':scope > span') || line
        ScrollTrigger.create({
          trigger: line,
          start: 'top 88%',
          once: true,
          onEnter: () => {
            gsap.to(inner, {
              yPercent: 0,
              duration: 1.1,
              ease: 'expo.out',
              delay: i * (opts.stagger ?? 0.08),
            })
          },
        })
      })
    }, ref)
    return () => ctx.revert()
  }, [selector, opts.stagger])
  return ref
}
