import React, { useEffect, useRef } from 'react'

const PostLabsScrollText = () => {
  const containerRef = useRef(null)
  const textRefs = useRef([])

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const handleScroll = () => {
      const containerRect = container.getBoundingClientRect()
      const containerCenter = containerRect.top + containerRect.height / 2
      const windowCenter = window.innerHeight / 2
      
      // Calculate scroll progress (-1 to 1, where 0 is center)
      const scrollProgress = (windowCenter - containerCenter) / (window.innerHeight / 2)
      const clampedProgress = Math.max(-1, Math.min(1, scrollProgress))
      
      // Animate each text element based on its position
      textRefs.current.forEach((textRef, index) => {
        if (!textRef) return
        
        // Calculate individual progress for each line
        const lineProgress = clampedProgress + (index * 0.15) // Stagger effect
        const opacity = Math.max(0.2, Math.min(1, 0.5 + lineProgress * 0.5))
        const fontWeight = Math.max(300, Math.min(700, 300 + lineProgress * 400))
        
        // Apply styles
        textRef.style.opacity = opacity
        textRef.style.fontWeight = fontWeight
        
        // Color transition from light gray to dark
        const colorValue = Math.max(180, Math.min(17, 180 - lineProgress * 163))
        textRef.style.color = `rgb(${colorValue}, ${colorValue}, ${colorValue})`
      })
    }

    window.addEventListener('scroll', handleScroll)
    handleScroll() // Initial call

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  const addToRefs = (el) => {
    if (el && !textRefs.current.includes(el)) {
      textRefs.current.push(el)
    }
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Spacer to allow scrolling */}
      <div className="h-screen bg-white"></div>
      
      <section 
        ref={containerRef}
        className="min-h-screen flex items-center justify-center px-8 py-20 bg-white"
      >
        <div className="max-w-5xl mx-auto text-center">
          <div className="space-y-4">
            <h2 
              ref={addToRefs}
              className="text-5xl md:text-6xl lg:text-7xl leading-tight transition-all duration-300"
              style={{ 
                fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
                opacity: 0.2,
                fontWeight: 300,
                color: 'rgb(180, 180, 180)',
                letterSpacing: '-0.02em'
              }}
            >
              Post Labs is rethinking
            </h2>
            
            <h2 
              ref={addToRefs}
              className="text-5xl md:text-6xl lg:text-7xl leading-tight transition-all duration-300"
              style={{ 
                fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
                opacity: 0.2,
                fontWeight: 300,
                color: 'rgb(180, 180, 180)',
                letterSpacing: '-0.02em'
              }}
            >
              how digital media works
            </h2>
            
            <h2 
              ref={addToRefs}
              className="text-5xl md:text-6xl lg:text-7xl leading-tight transition-all duration-300"
              style={{ 
                fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
                opacity: 0.2,
                fontWeight: 300,
                color: 'rgb(180, 180, 180)',
                letterSpacing: '-0.02em'
              }}
            >
              for Canadians. Our
            </h2>
            
            <h2 
              ref={addToRefs}
              className="text-5xl md:text-6xl lg:text-7xl leading-tight transition-all duration-300"
              style={{ 
                fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
                opacity: 0.2,
                fontWeight: 300,
                color: 'rgb(180, 180, 180)',
                letterSpacing: '-0.02em'
              }}
            >
              mission is simple: make
            </h2>
            
            <h2 
              ref={addToRefs}
              className="text-5xl md:text-6xl lg:text-7xl leading-tight transition-all duration-300"
              style={{ 
                fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
                opacity: 0.2,
                fontWeight: 300,
                color: 'rgb(180, 180, 180)',
                letterSpacing: '-0.02em'
              }}
            >
              journalism profitable,
            </h2>
            
            <h2 
              ref={addToRefs}
              className="text-5xl md:text-6xl lg:text-7xl leading-tight transition-all duration-300"
              style={{ 
                fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
                opacity: 0.2,
                fontWeight: 300,
                color: 'rgb(180, 180, 180)',
                letterSpacing: '-0.02em'
              }}
            >
              sustainable, and trusted –
            </h2>
            
            {/* Last line with different styling */}
            <h2 
              ref={addToRefs}
              className="text-4xl md:text-5xl lg:text-6xl leading-tight transition-all duration-300"
              style={{ 
                fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
                opacity: 0.3,
                fontWeight: 200,
                color: 'rgb(160, 160, 160)',
                letterSpacing: '-0.01em'
              }}
            >
              built for Canadians, by Canadians.
            </h2>
          </div>
          
          {/* Navigation buttons */}
          <div className="flex justify-center gap-6 mt-16">
            <button className="px-8 py-3 bg-black text-white rounded-full text-lg font-medium hover:bg-gray-800 transition-colors">
              About
            </button>
            <button className="px-8 py-3 bg-gray-100 text-gray-900 rounded-full text-lg font-medium hover:bg-gray-200 transition-colors">
              Contact
            </button>
          </div>
        </div>
      </section>
      
       
    </div>
  )
}

export default PostLabsScrollText