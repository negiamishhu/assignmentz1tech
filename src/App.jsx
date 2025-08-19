import './App.css'
import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import LandingHero from './components/LandingHero.jsx'
import Header from './components/Header.jsx'
import ThreeBoxes from './components/3boxes.jsx'
import ScrollingTextSection from './components/ScrollingTextSection.jsx'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  viewport: { once: true, margin: '-100px' },
})

function App() {
  const heroRef = useRef(null)
  const headerRef = useRef(null)

  useEffect(() => {
    if (!heroRef.current) return
    const ctx = gsap.context(() => {
      gsap.from('[data-animate="stagger-fade"]', {
        y: 24,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.08,
      })
    }, heroRef)

    // Header appear on mount
    if (headerRef.current) {
      gsap.from(headerRef.current, { y: -20, opacity: 0, duration: 0.6, ease: 'power3.out' })
    }

    return () => ctx.revert()
  }, [])

  return (
    <div className="relative min-h-screen bg-white text-neutral-900">
      {/* Three vertical grid lines across the page background */}
      <div
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(0,0,0,0.08), rgba(0,0,0,0.08)), linear-gradient(to right, rgba(0,0,0,0.08), rgba(0,0,0,0.08)), linear-gradient(to right, rgba(0,0,0,0.08), rgba(0,0,0,0.08))',
          backgroundSize: '1px 100%, 1px 100%, 1px 100%',
          backgroundRepeat: 'no-repeat',
          backgroundPosition: '25% 0, 50% 0, 75% 0',
        }}
      />

      <div className="relative z-10">
        <Header />
        <LandingHero />
        <ThreeBoxes />
        <ScrollingTextSection />
      </div>
    </div>
  )
}

export default App
