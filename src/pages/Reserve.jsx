import React, { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { HOUSES } from '../data/houses'
import Footer from '../components/Footer'

export default function Reserve() {
  const ref = useRef(null)
  const successRef = useRef(null)
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState({})
  const [form, setForm] = useState({ residence: HOUSES[0].slug, name: '', email: '', dates: '', guests: '2', notes: '' })

  useEffect(() => {
    if (!ref.current) return
    const ctx = gsap.context(() => {
      gsap.from(ref.current.querySelector('.r-title'), { y: 60, opacity: 0, duration: 1.2, ease: 'expo.out', delay: 0.1 })
      gsap.from(ref.current.querySelectorAll('.field'), { y: 24, opacity: 0, duration: 0.7, stagger: 0.06, ease: 'expo.out', delay: 0.3 })
    }, ref)
    return () => ctx.revert()
  }, [])

  useEffect(() => {
    if (submitted && successRef.current) {
      gsap.fromTo(successRef.current, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'expo.out' })
      successRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }, [submitted])

  const set = (k) => (e) => {
    setForm({ ...form, [k]: e.target.value })
    if (errors[k]) setErrors({ ...errors, [k]: null })
  }

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Please add your name.'
    if (!form.email.includes('@')) e.email = 'A valid email so we can confirm.'
    if (!form.dates.trim()) e.dates = 'A rough day or two helps.'
    return e
  }

  const onSubmit = (e) => {
    e.preventDefault()
    const eMap = validate()
    if (Object.keys(eMap).length) {
      setErrors(eMap)
      const firstKey = Object.keys(eMap)[0]
      const el = ref.current.querySelector(`[name="${firstKey}"]`)
      if (el) el.focus()
      return
    }
    setSubmitted(true)
  }

  const selectedHouse = HOUSES.find((h) => h.slug === form.residence)

  return (
    <div ref={ref}>
      <section className="px-6 sm:px-10 pt-36 sm:pt-48 pb-12">
        <p className="text-meta mb-6">Schedule a viewing</p>
        <h1 className="r-title text-mega leading-[0.88] tracking-[-0.045em] max-w-[14ch]">
          See the home.
        </h1>
        <p className="mt-10 max-w-[40rem] text-lede text-[var(--color-muted)] leading-relaxed">
          Tell us which listing and which day works. An agent confirms the same day, never later than the next morning. In person or by private video, whichever you prefer.
        </p>
      </section>

      <section className="px-6 sm:px-10 pb-44">
        <div className="grid grid-cols-12 gap-8">
          {!submitted ? (
            <form onSubmit={onSubmit} className="col-span-12 sm:col-span-7 space-y-6" noValidate>
              <div className="field">
                <label className="text-meta block mb-2">Listing</label>
                <select name="residence" value={form.residence} onChange={set('residence')} className="w-full bg-transparent hairline-muted pill px-5 py-3.5 text-sm focus:border-[var(--color-accent)] outline-none">
                  {HOUSES.map((h) => <option key={h.slug} value={h.slug} className="bg-[var(--color-bg)]">{h.title}, {h.location}</option>)}
                </select>
              </div>
              <div className="field grid grid-cols-2 gap-4">
                <div>
                  <label className="text-meta block mb-2">Name {errors.name && <span className="text-[var(--color-accent)] normal-case tracking-normal">&middot; {errors.name}</span>}</label>
                  <input name="name" value={form.name} onChange={set('name')} type="text" className={`w-full bg-transparent pill px-5 py-3.5 text-sm outline-none transition-colors ${errors.name ? 'border border-[var(--color-accent)]' : 'hairline-muted focus:border-[var(--color-accent)]'}`} />
                </div>
                <div>
                  <label className="text-meta block mb-2">Email {errors.email && <span className="text-[var(--color-accent)] normal-case tracking-normal">&middot; {errors.email}</span>}</label>
                  <input name="email" value={form.email} onChange={set('email')} type="email" className={`w-full bg-transparent pill px-5 py-3.5 text-sm outline-none transition-colors ${errors.email ? 'border border-[var(--color-accent)]' : 'hairline-muted focus:border-[var(--color-accent)]'}`} />
                </div>
              </div>
              <div className="field grid grid-cols-2 gap-4">
                <div>
                  <label className="text-meta block mb-2">Preferred day {errors.dates && <span className="text-[var(--color-accent)] normal-case tracking-normal">&middot; {errors.dates}</span>}</label>
                  <input name="dates" value={form.dates} onChange={set('dates')} type="text" placeholder="e.g. Friday morning or next Tuesday" className={`w-full bg-transparent pill px-5 py-3.5 text-sm outline-none transition-colors placeholder:text-[var(--color-muted)]/50 ${errors.dates ? 'border border-[var(--color-accent)]' : 'hairline-muted focus:border-[var(--color-accent)]'}`} />
                </div>
                <div>
                  <label className="text-meta block mb-2">Party size</label>
                  <input name="guests" value={form.guests} onChange={set('guests')} type="number" min="1" max="10" className="w-full bg-transparent hairline-muted pill px-5 py-3.5 text-sm focus:border-[var(--color-accent)] outline-none" />
                </div>
              </div>
              <div className="field">
                <label className="text-meta block mb-2">Anything else we should know</label>
                <textarea name="notes" value={form.notes} onChange={set('notes')} rows="5" placeholder="In town from Boston, would also be open to seeing one more if available." className="w-full bg-transparent hairline-muted rounded-[20px] px-5 py-4 text-sm focus:border-[var(--color-accent)] outline-none resize-none placeholder:text-[var(--color-muted)]/40" />
              </div>
              <div className="field pt-2">
                <button type="submit" className="pill bg-[var(--color-ink)] text-[var(--color-bg)] px-7 py-3.5 text-sm hover:bg-[var(--color-accent)] inline-flex items-center gap-3">
                  Request the viewing
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M1 11L11 1M11 1H4M11 1V8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>
                </button>
                <p className="text-meta mt-4">We hold every inquiry in confidence.</p>
              </div>
            </form>
          ) : (
            <div ref={successRef} className="col-span-12 sm:col-span-7 hairline-muted rounded-[28px] p-10 sm:p-14">
              <p className="text-meta mb-4">Received</p>
              <h2 className="text-display leading-[1.05] tracking-tight max-w-[20ch]">
                Thank you, {form.name.split(' ')[0]}.
              </h2>
              <p className="mt-6 text-md text-[var(--color-muted)] leading-relaxed max-w-[40ch]">
                The agent for this listing will write to <span className="text-[var(--color-ink)]">{form.email}</span> today with a confirmed time and the address.
              </p>
              <dl className="mt-10 grid grid-cols-2 gap-y-3 text-sm max-w-[40ch]">
                <dt className="text-[var(--color-muted)]">Listing</dt><dd>{selectedHouse?.title}</dd>
                <dt className="text-[var(--color-muted)]">Day</dt><dd>{form.dates}</dd>
                <dt className="text-[var(--color-muted)]">Party</dt><dd>{form.guests}</dd>
              </dl>
              <button onClick={() => { setSubmitted(false); setForm({ residence: HOUSES[0].slug, name: '', email: '', dates: '', guests: '2', notes: '' }) }} className="mt-12 text-sm text-[var(--color-accent)] hover:underline">
                Request another viewing
              </button>
            </div>
          )}

          <aside className="col-span-12 sm:col-span-4 sm:col-start-9 space-y-8">
            <div>
              <p className="text-meta mb-3">Showings</p>
              <p className="text-md">Mon to Sat, 9 to 6<br/>Sunday by arrangement</p>
            </div>
            <div>
              <p className="text-meta mb-3">What to bring</p>
              <p className="text-md text-[var(--color-muted)] leading-relaxed">Pre-qualification helps if the listing has been short-listed. We can introduce you to a preferred lender if you do not already have one.</p>
            </div>
            <div>
              <p className="text-meta mb-3">Skip the form</p>
              <p className="text-md">
                <a href="tel:+12035550188" className="hover:text-[var(--color-accent)]">+1 (203) 555 0188</a><br/>
                <a href="mailto:hello@northoak.example" className="hover:text-[var(--color-accent)]">hello@northoak.example</a>
              </p>
            </div>
          </aside>
        </div>
      </section>

      <Footer />
    </div>
  )
}
