import React from 'react'
import { Link, useLocation } from 'react-router-dom'

export default function Nav() {
  const { pathname } = useLocation()
  const onHome = pathname === '/'
  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-6 sm:px-8 pt-5">
      <div className="flex items-start justify-between">
        <Link to="/" className={`text-sm tracking-[0.18em] transition-opacity ${onHome ? 'opacity-0 pointer-events-none' : 'opacity-90 hover:opacity-100'}`}>
          NORTH <span className="text-serif text-[var(--color-muted)]">&amp;</span> OAK
        </Link>
        <Link
          to="/reserve"
          className="pill hairline pl-5 pr-2 py-2 text-sm inline-flex items-center gap-3 bg-[color-mix(in_srgb,var(--color-ink)_4%,transparent)] backdrop-blur-md hover:bg-[color-mix(in_srgb,var(--color-ink)_8%,transparent)] transition-colors group"
        >
          <span className="leading-none">Schedule a viewing</span>
          <span aria-hidden className="w-7 h-7 rounded-full bg-[var(--color-ink)] text-[var(--color-bg)] inline-flex items-center justify-center transition-transform group-hover:rotate-45">
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M2 8L8 2M8 2H3M8 2V7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </span>
        </Link>
      </div>
    </header>
  )
}
