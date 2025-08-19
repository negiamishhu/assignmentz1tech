import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Lenis from 'lenis'
import { gsap } from 'gsap'

// Initialize Lenis smooth scrolling
const lenis = new Lenis({
	smoothWheel: true,
	lerp: 0.1,
})

function onAnimationFrame(time) {
	lenis.raf(time)
	requestAnimationFrame(onAnimationFrame)
}

requestAnimationFrame(onAnimationFrame)

// Optional: expose lenis for GSAP or debugging
window.lenis = lenis

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
