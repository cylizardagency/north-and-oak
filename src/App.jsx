import React, { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useSmoothScroll } from './hooks/useSmoothScroll'
import Nav from './components/Nav'
import SideRail from './components/SideRail'
import MenuPill from './components/MenuPill'
import MenuOverlay from './components/MenuOverlay'
import Cursor from './components/Cursor'
import PageTransition from './components/PageTransition'
import Splash from './components/Splash'
import ScrollProgress from './components/ScrollProgress'

import Home from './pages/Home'
import Houses from './pages/Houses'
import HouseDetail from './pages/HouseDetail'
import Activities from './pages/Activities'
import ActivityDetail from './pages/ActivityDetail'
import About from './pages/About'
import Reserve from './pages/Reserve'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true, force: true })
    const id = requestAnimationFrame(() => ScrollTrigger.refresh())
    const t = setTimeout(() => ScrollTrigger.refresh(), 220)
    return () => { cancelAnimationFrame(id); clearTimeout(t) }
  }, [pathname])
  return null
}

function Shell() {
  useSmoothScroll()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="relative min-h-screen bg-[var(--color-bg)] text-[var(--color-ink)] noise">
      <Splash />
      <ScrollToTop />
      <Cursor />
      <PageTransition />
      <Nav onMenuClick={() => setMenuOpen(true)} />
      <SideRail />
      <ScrollProgress />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/houses" element={<Houses />} />
          <Route path="/houses/:slug" element={<HouseDetail />} />
          <Route path="/activities" element={<Activities />} />
          <Route path="/activities/:slug" element={<ActivityDetail />} />
          <Route path="/about" element={<About />} />
          <Route path="/reserve" element={<Reserve />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <MenuPill onClick={() => setMenuOpen((v) => !v)} open={menuOpen} />
      <MenuOverlay open={menuOpen} onClose={() => setMenuOpen(false)} />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Shell />
    </BrowserRouter>
  )
}
