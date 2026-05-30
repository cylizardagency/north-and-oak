import React from 'react'
import { Link } from 'react-router-dom'
import Footer from '../components/Footer'

export default function NotFound() {
  return (
    <div>
      <section className="px-6 sm:px-10 pt-36 sm:pt-52 pb-40 min-h-[70vh] flex flex-col justify-center">
        <p className="text-meta mb-6">404 / Off the map</p>
        <h1 className="text-mega leading-[0.88] tracking-[-0.045em] max-w-[16ch]">
          That address is not on our list.
        </h1>
        <p className="mt-10 max-w-[42rem] text-lede text-[var(--color-muted)] leading-relaxed">
          The page you were looking for is not a current listing or service. The portfolio is small by design.
        </p>
        <div className="mt-12">
          <Link to="/" className="pill bg-[var(--color-ink)] text-[var(--color-bg)] px-6 py-3 text-sm inline-flex items-center gap-3 hover:bg-[var(--color-accent)]">
            Back to the front door
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M1 11L11 1M11 1H4M11 1V8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>
          </Link>
        </div>
      </section>
      <Footer />
    </div>
  )
}
