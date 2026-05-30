import { useEffect } from 'react'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function useSmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.6,                                        // longer than default; buttery
      easing: (t) => 1 - Math.pow(1 - t, 4),                // ease-out-quart, very smooth on stop
      smoothWheel: true,
      smoothTouch: false,
      wheelMultiplier: 0.9,                                 // slightly damp wheel for slower glide
      touchMultiplier: 1.4,
      lerp: 0.08,                                           // lower = smoother interpolation
      syncTouch: false,
      infinite: false,
    })

    lenis.on('scroll', ScrollTrigger.update)

    const raf = (time) => {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    // Expose for debugging
    window.__lenis = lenis

    return () => {
      gsap.ticker.remove(raf)
      lenis.destroy()
      delete window.__lenis
    }
  }, [])
}
