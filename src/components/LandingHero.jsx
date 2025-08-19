import { useEffect, useRef } from 'react'

export default function LandingHero() {
	const glowRef = useRef(null)

	useEffect(() => {
		const glowEl = glowRef.current
		if (!glowEl) return

		let mouseX = 0
		let mouseY = 0
		let glowX = 0
		let glowY = 0
		let rafId = 0

		const onMove = (e) => {
			mouseX = e.clientX
			mouseY = e.clientY
		}

		const loop = () => {
			glowX += (mouseX - glowX) * 0.1
			glowY += (mouseY - glowY) * 0.1
			glowEl.style.transform = `translate(${glowX - 200}px, ${glowY - 200}px)`
			rafId = requestAnimationFrame(loop)
		}

		window.addEventListener('mousemove', onMove)
		rafId = requestAnimationFrame(loop)

		return () => {
			window.removeEventListener('mousemove', onMove)
			cancelAnimationFrame(rafId)
		}
	}, [])

	return (
		<section className="relative overflow-hidden bg-[#f8f8f2] min-h-screen">
			{/* Yellow patch/glow - positioned more specifically */}
			<div className="absolute top-0 left-0 z-0 opacity-80 rounded-br-[100px]" />

			{/* Three vertical grid lines */}
			<div
				className="pointer-events-none absolute inset-0 z-10"
				style={{
					backgroundImage:
						'linear-gradient(to right, rgba(0,0,0,0.12), rgba(0,0,0,0.12)), linear-gradient(to right, rgba(0,0,0,0.12), rgba(93, 90, 90, 0.12)), linear-gradient(to right, rgba(0,0,0,0.12), rgba(0,0,0,0.12))',
					backgroundSize: '1px 100%, 1px 100%, 1px 100%',
					backgroundRepeat: 'no-repeat',
					backgroundPosition: '25% 0, 50% 0, 75% 0',
				}}
			/>
			
			{/* Cursor-follow glow */}
			<div
				ref={glowRef}
				className="pointer-events-none fixed z-20 h-[900px] w-[1000px] rounded-full mix-blend-multiply [background:radial-gradient(circle,rgba(255,235,59,0.8)_0%,rgba(255,235,59,0.4)_40%,transparent_70%)]"
				style={{ transform: 'translate(-200px, -200px)' }}
			/>

			<div className="relative min-h-screen pl-10 z-20">
				{/* Main headline - positioned in center-left */}
				<div className="flex items-center min-h-screen">
					<h1 className="text-[80px] md:text-[120px] lg:text-[140px]   leading-[1] tracking-tight text-black  ">
						The Future of<br />
						News Starts Here
					</h1>
				</div>

				{/* Down arrow - positioned absolutely in bottom right */}
				<div className="absolute bottom-8 right-8 md:bottom-12 md:right-16 lg:bottom-60 lg:right-10">
					<img 
						src="/images/dropdown.svg" 
						loading="lazy" 
						alt="Down arrow"
						className="w-20 h-20 md:w-20 md:h-20 lg:w-44 lg:h-44 animate-bounce"
						style={{
							transform: 'translate(0px, 0px) scale(1, 1) rotate(0deg)',
							transition: 'none',
							animationDuration: '7s'
						}}
					/>
				</div>
			</div>
		</section>
	)
}