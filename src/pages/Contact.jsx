import React, { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import Footer from '../components/Footer'

const OFFICES = [
  { city: 'Greenwich', address: 'Greenwich Avenue', tel: '+1 (203) 555 0188', hours: 'Mon to Sat' },
  { city: 'Carmel', address: 'Ocean Avenue', tel: '+1 (831) 555 0119', hours: 'Mon to Sat' },
  { city: 'Park City', address: 'Heber Avenue', tel: '+1 (435) 555 0142', hours: 'Mon to Fri' },
  { city: 'Hudson, NY', address: 'Warren Street', tel: '+1 (518) 555 0170', hours: 'By appointment' },
]

const TOPICS = [['general', 'Just a question'], ['buy', 'Looking to buy'], ['sell', 'Looking to sell']]

export default function Contact() {
  const ref = useRef(null)
  const successRef = useRef(null)
  const [sent, setSent] = useState(false)
  const [errors, setErrors] = useState({})
  const [form, setForm] = useState({ topic: 'general', name: '', email: '', message: '' })

  useEffect(() => {
    if (!ref.current) return
    const ctx = gsap.context(() => {
      gsap.from(ref.current.querySelector('.c-title'), { y: 60, opacity: 0, duration: 1.2, ease: 'expo.out', delay: 0.1 })
      gsap.from(ref.current.querySelectorAll('.office'), { y: 30, opacity: 0, duration: 0.9, stagger: 0.08, ease: 'expo.out', delay: 0.4 })
      gsap.from(ref.current.querySelectorAll('.field'), { y: 22, opacity: 0, stagger: 0.06, duration: 0.7, ease: 'expo.out', delay: 0.5 })
    }, ref)
    return () => ctx.revert()
  }, [])

  useEffect(() => {
    if (sent && successRef.current) {
      gsap.fromTo(successRef.current, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'expo.out' })
      successRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }, [sent])

  const set = (k) => (e) => {
    setForm({ ...form, [k]: e.target.value })
    if (errors[k]) setErrors({ ...errors, [k]: null })
  }

  const submit = (e) => {
    e.preventDefault()
    const eMap = {}
    if (!form.name.trim()) eMap.name = 'Your name?'
    if (!form.email.includes('@')) eMap.email = 'A valid email helps us reply.'
    if (form.message.trim().length < 10) eMap.message = 'A sentence or two, please.'
    if (Object.keys(eMap).length) { setErrors(eMap); return }
    setSent(true)
  }

  const topicLabel = TOPICS.find(([v]) => v === form.topic)?.[1]

  return (
    <div ref={ref}>
      <section className="px-6 sm:px-10 pt-36 sm:pt-48 pb-16">
        <p className="text-meta mb-6">Contact</p>
        <h1 className="c-title text-mega leading-[0.88] tracking-[-0.045em] max-w-[16ch]">
          Send a note.
        </h1>
        <p className="mt-10 max-w-[42rem] text-lede text-[var(--color-muted)] leading-relaxed">
          Buying, selling, or just asking about a neighborhood. Every message is read by an agent. If we are not the right firm for the question, we will tell you who is.
        </p>
      </section>

      <section className="px-6 sm:px-10 pb-24">
        <div className="grid grid-cols-12 gap-8">
          {!sent ? (
            <form onSubmit={submit} className="col-span-12 sm:col-span-7 space-y-6" noValidate>
              <div className="field grid grid-cols-3 gap-2">
                {TOPICS.map(([v, l]) => (
                  <button type="button" key={v} onClick={() => setForm({ ...form, topic: v })}
                    className={`pill px-4 py-2.5 text-sm transition-colors ${form.topic === v ? 'bg-[var(--color-ink)] text-[var(--color-bg)]' : 'hairline-muted text-[var(--color-ink)] hover:bg-[var(--color-ink)]/5'}`}>
                    {l}
                  </button>
                ))}
              </div>
              <div className="field grid grid-cols-2 gap-4">
                <div>
                  <label className="text-meta block mb-2">Name {errors.name && <span className="text-[var(--color-accent)] normal-case tracking-normal">&middot; {errors.name}</span>}</label>
                  <input name="name" value={form.name} onChange={set('name')} type="text" className={`w-full bg-transparent pill px-5 py-3.5 text-sm outline-none ${errors.name ? 'border border-[var(--color-accent)]' : 'hairline-muted focus:border-[var(--color-accent)]'}`} />
                </div>
                <div>
                  <label className="text-meta block mb-2">Email {errors.email && <span className="text-[var(--color-accent)] normal-case tracking-normal">&middot; {errors.email}</span>}</label>
                  <input name="email" value={form.email} onChange={set('email')} type="email" className={`w-full bg-transparent pill px-5 py-3.5 text-sm outline-none ${errors.email ? 'border border-[var(--color-accent)]' : 'hairline-muted focus:border-[var(--color-accent)]'}`} />
                </div>
              </div>
              <div className="field">
                <label className="text-meta block mb-2">What is on your mind {errors.message && <span className="text-[var(--color-accent)] normal-case tracking-normal">&middot; {errors.message}</span>}</label>
                <textarea name="message" value={form.message} onChange={set('message')} rows="6" className={`w-full bg-transparent rounded-[20px] px-5 py-4 text-sm outline-none resize-none ${errors.message ? 'border border-[var(--color-accent)]' : 'hairline-muted focus:border-[var(--color-accent)]'}`} />
              </div>
              <div className="field pt-2">
                <button type="submit" className="pill bg-[var(--color-ink)] text-[var(--color-bg)] px-7 py-3.5 text-sm hover:bg-[var(--color-accent)] inline-flex items-center gap-3">
                  Send
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M1 11L11 1M11 1H4M11 1V8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>
                </button>
              </div>
            </form>
          ) : (
            <div ref={successRef} className="col-span-12 sm:col-span-7 hairline-muted rounded-[28px] p-10 sm:p-14">
              <p className="text-meta mb-4">Received</p>
              <h2 className="text-display leading-[1.05] tracking-tight max-w-[20ch]">
                Got it, {form.name.split(' ')[0]}.
              </h2>
              <p className="mt-6 text-md text-[var(--color-muted)] leading-relaxed max-w-[40ch]">
                An agent will read your note and write back to <span className="text-[var(--color-ink)]">{form.email}</span>. Same day if before 5pm in your market.
              </p>
              <dl className="mt-10 grid grid-cols-2 gap-y-3 text-sm max-w-[40ch]">
                <dt className="text-[var(--color-muted)]">Topic</dt><dd>{topicLabel}</dd>
                <dt className="text-[var(--color-muted)]">Length</dt><dd>{form.message.length} characters</dd>
              </dl>
              <button onClick={() => { setSent(false); setForm({ topic: 'general', name: '', email: '', message: '' }) }} className="mt-12 text-sm text-[var(--color-accent)] hover:underline">
                Send another note
              </button>
            </div>
          )}

          <aside className="col-span-12 sm:col-span-4 sm:col-start-9">
            <p className="text-meta mb-5">A faster way</p>
            <p className="text-md mb-8">
              <a className="hover:text-[var(--color-accent)]" href="mailto:hello@northoak.example">hello@northoak.example</a><br/>
              <a className="hover:text-[var(--color-accent)]" href="tel:+12035550188">+1 (203) 555 0188</a>
            </p>
            <p className="text-meta mb-5">Confidentiality</p>
            <p className="text-sm text-[var(--color-muted)] leading-relaxed">Anything about a specific buyer or seller is held in confidence. We can sign an NDA before our first reply on request.</p>
          </aside>
        </div>
      </section>

      <section className="px-6 sm:px-10 pb-44">
        <p className="text-meta mb-10">Where we sit</p>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {OFFICES.map((o) => (
            <div key={o.city} className="office hairline-muted rounded-[20px] p-6 hover:border-[var(--color-accent)]/40">
              <p className="text-section leading-none">{o.city}</p>
              <p className="text-sm text-[var(--color-muted)] mt-4 leading-relaxed">{o.address}</p>
              <p className="text-sm mt-3"><a className="hover:text-[var(--color-accent)]" href={`tel:${o.tel.replace(/[^+0-9]/g, '')}`}>{o.tel}</a></p>
              <p className="text-meta mt-4">{o.hours}</p>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  )
}
