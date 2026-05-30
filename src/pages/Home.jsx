import React from 'react'
import Hero from '../components/Hero'
import Welcome from '../components/Welcome'
import Quote from '../components/Quote'
import Choose from '../components/Choose'
import Showcase from '../components/Showcase'
import Location from '../components/Location'
import Activities from '../components/Activities'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <>
      <Hero />
      <Welcome />
      <Quote />
      <Choose />
      <Showcase />
      <Location />
      <Activities />
      <Footer />
    </>
  )
}
