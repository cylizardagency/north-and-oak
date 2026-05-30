import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

const HOVER_SEL = 'a, button, [data-cursor="hover"]'

export default function Cursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    const dot = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return
    gsap.set([dot, ring], { autoAlpha: 0 })
    let mx = -100, my = -100, rx = mx, ry = my
    let visible = false

    const onMove = (e) => {
      mx = e.clientX; my = e.clientY
      gsap.set(dot, { x: mx, y: my })
      if (!visible) { gsap.to([dot, ring], { autoAlpha: 1, duration: 0.4 }); visible = true }
    }
    window.addEventListener('mousemove', onMove)

    const ticker = () => {
      rx += (mx - rx) * 0.18
      ry += (my - ry) * 0.18
      gsap.set(ring, { x: rx, y: ry })
    }
    gsap.ticker.add(ticker)

    const onOver = (e) => {
      if (e.target.closest && e.target.closest(HOVER_SEL)) ring.classList.add('hover')
    }
    const onOut = (e) => {
      const from = e.target.closest && e.target.closest(HOVER_SEL)
      const to = e.relatedTarget && e.relatedTarget.closest && e.relatedTarget.closest(HOVER_SEL)
      if (from && !to) ring.classList.remove('hover')
    }
    document.addEventListener('mouseover', onOver)
    document.addEventListener('mouseout', onOut)

    return () => {
      window.removeEventListener('mousemove', onMove)
      gsap.ticker.remove(ticker)
      document.removeEventListener('mouseover', onOver)
      document.removeEventListener('mouseout', onOut)
    }
  }, [])

  return (
    <>
      <div ref={ringRef} className="cursor-ring" />
      <div ref={dotRef} className="cursor-dot" />
    </>
  )
}
