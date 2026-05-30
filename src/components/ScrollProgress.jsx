import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

export default function ScrollProgress() {
  const fillRef = useRef(null)
  const labelRef = useRef(null)

  useEffect(() => {
    let raf = 0
    const update = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight
      const y = window.scrollY
      const p = h > 0 ? Math.min(1, Math.max(0, y / h)) : 0
      if (fillRef.current) gsap.set(fillRef.current, { scaleY: p, transformOrigin: 'top' })
      if (labelRef.current) labelRef.current.textContent = String(Math.round(p * 100)).padStart(2, '0')
      raf = requestAnimationFrame(update)
    }
    raf = requestAnimationFrame(update)
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <div className="fixed top-1/2 right-3 sm:right-4 -translate-y-1/2 z-40 hidden sm:flex flex-col items-center gap-3 pointer-events-none">
      <span ref={labelRef} className="text-[10px] tracking-[0.2em] text-[var(--color-muted)] tabular-nums">00</span>
      <div className="relative w-px h-32 bg-[var(--color-line)]">
        <div ref={fillRef} className="absolute inset-0 bg-[var(--color-accent)]" style={{ transform: 'scaleY(0)', transformOrigin: 'top' }} />
      </div>
    </div>
  )
}
