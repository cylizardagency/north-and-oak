import React, { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { gsap } from 'gsap'

export default function PageTransition() {
  const ref = useRef(null)
  const { pathname } = useLocation()
  const first = useRef(true)
  useEffect(() => {
    if (!ref.current) return
    if (first.current) { first.current = false; return }
    // Quick veil that lets the new page animate in cleanly
    const tl = gsap.timeline()
    tl.set(ref.current, { autoAlpha: 1 })
    tl.to(ref.current, { autoAlpha: 0, duration: 0.85, ease: 'expo.out', delay: 0.05 })
  }, [pathname])
  return <div ref={ref} className="page-fader" />
}
