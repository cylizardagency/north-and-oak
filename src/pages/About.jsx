import React, { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Footer from '../components/Footer'

const DISCIPLINES = [
  {
    n: '01',
    label: 'Sales',
    title: 'We list about a dozen homes at a time.',
    body: 'The agent who handles the first showing closes the sale. The same person picks up the phone three years later when a sink leaks.',
    img: 'https://images.unsplash.com/photo-1567016376408-0226e4d0c1ea?auto=format&fit=crop&w=1600&q=85',
  },
  {
    n: '02',
    label: 'Buyers',
    title: 'We find homes before they are public.',
    body: 'A retainer engagement, a tight brief, a market we already know. About sixty percent of what we close on for buyers is off-market.',
    img: 'https://images.unsplash.com/photo-1591474200742-8e512e6f98f8?auto=format&fit=crop&w=1600&q=85',
  },
  {
    n: '03',
    label: 'Care',
    title: 'We look after homes between visits.',
    body: 'For owners who live elsewhere most of the year. A weekly walkthrough, vendor coordination, a written Sunday report.',
    img: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=85',
  },
  {
    n: '04',
    label: 'Interiors',
    title: 'We style the homes we sell.',
    body: 'A small in-house design team. Started as listing prep, grew into an ongoing service for the buyers who asked us to keep going.',
    img: 'https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&w=1600&q=85',
  },
]

const TIMELINE = [
  ['2009', 'Started in Greenwich with one office, three agents, a partnership with a local architect.'],
  ['2013', 'Opened Carmel. Began representing modernist sales on the secondary market.'],
  ['2018', 'Property care launched after a long-time client asked us to look after the house between visits.'],
  ['2021', 'Park City office opens, focused on slope-side and ridge homes.'],
  ['2024', 'Hudson Valley desk. Eleven people on the team, across four markets.'],
]

const PRINCIPLES = [
  ['No volume targets', 'Agents are not paid to close more deals than they should.'],
  ['Same person, start to finish', 'No handoffs. The agent at first showing closes the file.'],
  ['No referral kickbacks', 'We pay no fee, accept no fee, on any vendor we recommend.'],
  ['Plain disclosures', 'Every dual representation, every commission split, written and shown up front.'],
]

export default function About() {
  const ref = useRef(null)
  useEffect(() => {
    if (!ref.current) return
    const ctx = gsap.context(() => {
      gsap.from(ref.current.querySelector('.ab-title'), { y: 60, opacity: 0, duration: 1.2, ease: 'expo.out', delay: 0.1 })
      gsap.from(ref.current.querySelectorAll('.ab-line'), {
        y: 30, opacity: 0, duration: 1.0, stagger: 0.08, ease: 'expo.out', delay: 0.35,
      })
      gsap.from(ref.current.querySelectorAll('.disc-card'), {
        y: 60, opacity: 0, duration: 1.0, stagger: 0.1, ease: 'expo.out',
        scrollTrigger: { trigger: ref.current.querySelector('.disciplines'), start: 'top 78%', once: true },
      })
      ref.current.querySelectorAll('.disc-card img').forEach((img) => {
        gsap.fromTo(img, { scale: 1.12, yPercent: -6 }, {
          scale: 1.0, yPercent: 6, ease: 'none',
          scrollTrigger: { trigger: img.closest('.disc-card'), start: 'top bottom', end: 'bottom top', scrub: 1.3 },
        })
      })
      gsap.from(ref.current.querySelectorAll('.tl-row'), {
        x: -30, opacity: 0, duration: 0.9, stagger: 0.08, ease: 'expo.out',
        scrollTrigger: { trigger: ref.current.querySelector('.timeline'), start: 'top 78%', once: true },
      })
      gsap.from(ref.current.querySelectorAll('.principle'), {
        y: 30, opacity: 0, duration: 0.8, stagger: 0.08, ease: 'expo.out',
        scrollTrigger: { trigger: ref.current.querySelector('.principles'), start: 'top 80%', once: true },
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <div ref={ref}>
      <section className="px-6 sm:px-10 pt-36 sm:pt-48 pb-28">
        <p className="text-meta mb-6">A real estate firm, since 2009</p>
        <h1 className="ab-title text-mega leading-[0.88] tracking-[-0.045em] max-w-[14ch]">
          A small firm,<br/>by design.
        </h1>
        <div className="mt-16 grid grid-cols-12 gap-8">
          <p className="col-span-12 sm:col-span-7 text-section leading-[1.2] tracking-tight max-w-[42rem]">
            <span className="ab-line block">NORTH &amp; OAK is eleven people in four offices: Greenwich, Carmel, Park City, and Hudson, NY.</span>
            <span className="ab-line block mt-4">We list and we represent buyers. We do not run a brokerage built for volume.</span>
            <span className="ab-line block mt-4">Sixteen years in, almost every client started with an introduction from someone we already work with.</span>
          </p>
          <aside className="col-span-12 sm:col-span-4 sm:col-start-9 text-sm text-[var(--color-muted)] space-y-6">
            <div>
              <p className="text-meta mb-2 text-[var(--color-ink)]">In numbers</p>
              <p className="leading-relaxed">$2.1B closed since 2009 &middot; 16 years &middot; 98.4% list-to-sale &middot; 11 people, 4 offices.</p>
            </div>
            <div>
              <p className="text-meta mb-2 text-[var(--color-ink)]">Licensed in</p>
              <p className="leading-relaxed">Connecticut, California, Utah, and New York. Member of NAR, ICSC, and Luxury Portfolio.</p>
            </div>
          </aside>
        </div>
      </section>

      <section className="disciplines px-6 sm:px-10 pb-32">
        <div className="flex items-end justify-between mb-12">
          <p className="text-meta">What the firm does</p>
          <p className="text-meta hidden sm:block">Read in order</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-7">
          {DISCIPLINES.map((d) => (
            <article key={d.n} className="disc-card group relative capsule-mask aspect-[5/4] overflow-hidden">
              <img src={d.img} alt={d.label} className="absolute inset-0 w-full h-[115%] object-cover will-change-transform transition-all duration-[1.4s] group-hover:scale-[1.04]" />
              <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-black/15 to-black/75" />

              <div className="absolute inset-0 p-7 sm:p-9 flex flex-col justify-between text-[var(--color-ink)]">
                <div className="flex items-baseline justify-between text-meta">
                  <span>{d.n} / {d.label}</span>
                </div>
                <div>
                  <h3 className="text-section leading-[1.0] tracking-tight max-w-[22ch] drop-shadow-[0_2px_18px_rgba(0,0,0,0.55)]">{d.title}</h3>
                  <p className="mt-4 text-sm text-[var(--color-ink)]/85 max-w-[32rem] leading-relaxed">{d.body}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="principles px-6 sm:px-10 pb-32">
        <p className="text-meta mb-10">House rules</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PRINCIPLES.map(([title, body]) => (
            <div key={title} className="principle hairline-muted rounded-[20px] p-6 hover:border-[var(--color-accent)]/40 transition-colors">
              <p className="text-md mb-3">{title}</p>
              <p className="text-sm text-[var(--color-muted)] leading-relaxed">{body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="timeline px-6 sm:px-10 pb-44">
        <p className="text-meta mb-10">The short version</p>
        <ul className="border-t border-[var(--color-line)]">
          {TIMELINE.map(([year, text]) => (
            <li key={year} className="tl-row grid grid-cols-12 gap-6 py-8 border-b border-[var(--color-line)] items-baseline">
              <span className="col-span-3 sm:col-span-2 text-display tracking-tight text-[var(--color-accent)]">{year}</span>
              <p className="col-span-9 sm:col-span-10 text-lede text-[var(--color-ink)]/95 leading-[1.3] max-w-[42rem]">{text}</p>
            </li>
          ))}
        </ul>
      </section>

      <Footer />
    </div>
  )
}
