import React, { useRef, useEffect } from 'react'
import { gsap } from 'gsap'

export default function MenuPill({ onClick, open }) {
  const ref = useRef(null)

  useEffect(() => {
    if (!ref.current) return
    const el = ref.current
    const onMove = (e) => {
      const r = el.getBoundingClientRect()
      const cx = r.left + r.width / 2
      const cy = r.top + r.height / 2
      const dx = (e.clientX - cx) * 0.18
      const dy = (e.clientY - cy) * 0.18
      const dist = Math.hypot(e.clientX - cx, e.clientY - cy)
      if (dist < 140) {
        gsap.to(el, { x: dx, y: dy, duration: 0.4, ease: 'power2.out' })
      } else {
        gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: 'power3.out' })
      }
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[60]">
      <button
        ref={ref}
        onClick={onClick}
        className="pill bg-[var(--color-ink)] text-[var(--color-bg)] pl-5 pr-2 py-2 flex items-center gap-3 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.6)] hover:shadow-[0_18px_40px_-12px_rgba(0,0,0,0.7)] transition-shadow"
        aria-label={open ? 'Close menu' : 'Open menu'}
      >
        <span className="text-sm tracking-wide leading-none">{open ? 'Close' : 'Menu'}</span>
        <span className="w-7 h-7 rounded-full bg-[var(--color-bg)] text-[var(--color-ink)] inline-flex items-center justify-center transition-transform duration-500" style={{ transform: open ? 'rotate(90deg)' : 'rotate(0)' }}>
          {open ? (
            <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M1.5 1.5L9.5 9.5M9.5 1.5L1.5 9.5" stroke="currentColor" strokeWidth="0.9" strokeLinecap="round"/>
            </svg>
          ) : (
            <svg width="13" height="9" viewBox="0 0 13 9" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M1 1H12" stroke="currentColor" strokeWidth="0.9" strokeLinecap="round"/>
              <path d="M1 4.5H12" stroke="currentColor" strokeWidth="0.9" strokeLinecap="round"/>
              <path d="M1 8H12" stroke="currentColor" strokeWidth="0.9" strokeLinecap="round"/>
            </svg>
          )}
        </span>
      </button>
    </div>
  )
}
