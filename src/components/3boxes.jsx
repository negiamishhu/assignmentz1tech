import { useState, useEffect, useRef } from 'react';

export default function ThreeBoxes() {
	const [isVisible, setIsVisible] = useState(false);
	const [settled, setSettled] = useState(false);
	const [layout, setLayout] = useState({ left: 0, right: 0, col: 0 });
	const sectionRef = useRef(null);
	const gridRef = useRef(null);
	const isDesktop = useRef(typeof window !== 'undefined' ? window.matchMedia('(min-width: 768px)').matches : true);
	const settleTimerRef = useRef(null);

	useEffect(() => {
		if (!isDesktop.current) {
			setIsVisible(true);
			setSettled(true);
			return;
		}

		const computeOffsets = () => {
			const gridEl = gridRef.current;
			if (!gridEl) return;
			const styles = getComputedStyle(gridEl);
			const gap = parseFloat(styles.columnGap || '0');
			const width = gridEl.clientWidth;
			const colWidth = (width - 2 * gap) / 3;
			const leftCenter = colWidth / 2;
			const centerCenter = colWidth + gap + colWidth / 2;
			const rightCenter = 2 * colWidth + 2 * gap + colWidth / 2;
			setLayout({ left: centerCenter - leftCenter, right: rightCenter - centerCenter, col: colWidth });
		};

		computeOffsets();
		window.addEventListener('resize', computeOffsets);

		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) {
					setIsVisible(true);
					if (settleTimerRef.current) clearTimeout(settleTimerRef.current);
					settleTimerRef.current = setTimeout(() => setSettled(true), 800);
				}
			},
			{ threshold: 0.55, rootMargin: '-100px 0px -100px 0px' }
		);

		if (sectionRef.current) observer.observe(sectionRef.current);

		return () => {
			window.removeEventListener('resize', computeOffsets);
			if (settleTimerRef.current) clearTimeout(settleTimerRef.current);
			if (sectionRef.current) observer.unobserve(sectionRef.current);
		};
	}, []);

	return (
		<section 
			ref={sectionRef}
			className="relative bg-[#f8f8f2] px-6 md:px-8 pb-20 mb-20 min-h-[600px] flex items-center"
		>
			<div className="w-full relative">
				<div ref={gridRef} className="grid gap-6 md:gap-8 lg:gap-10 md:grid-cols-3 relative min-h-[450px]">
					{/* Card 1 - slide left to column 1 */}
					<div 
						className="rounded-[50px] bg-black text-white p-10 flex flex-col justify-between h-[450px]"
						style={{
							willChange: 'transform',
							transition: settled ? 'none' : 'transform 800ms cubic-bezier(0.22,1,0.36,1)',
							position: settled ? 'static' : 'absolute',
							left: settled ? 'auto' : '50%',
							top: settled ? 'auto' : 0,
							width: settled ? 'auto' : `${layout.col}px`,
							transform: settled
								? 'translate(0, 0)'
								: isVisible
									? `translate(calc(-50% - ${layout.left}px), 0)`
									: 'translate(-50%, 0)',
							zIndex: settled ? 1 : 2,
						}}
					>
						<img src="/images/card1.svg" alt="pattern" className="w-16 h-16 md:w-20 md:h-20" />
						<h3 className="mt-auto text-4xl leading-tight tracking-tight">
							Empowering
							<br />
							Creators.
						</h3>
					</div>

					{/* Card 2 - stays center and is on top during animation */}
					<div 
						className="rounded-[50px] bg-black text-white p-10 flex flex-col justify-between h-[450px]"
						style={{
							willChange: 'transform',
							transition: settled ? 'none' : 'transform 800ms cubic-bezier(0.22,1,0.36,1)',
							position: settled ? 'static' : 'absolute',
							left: settled ? 'auto' : '50%',
							top: settled ? 'auto' : 0,
							width: settled ? 'auto' : `${layout.col}px`,
							transform: settled ? 'translate(0,0)' : 'translate(-50%, 0)',
							zIndex: settled ? 1 : 0,
						}}
					>
						<img src="/images/iconpattern.svg" alt="pattern" className="w-16 h-16 md:w-20 md:h-20" />
						<h3 className="mt-auto text-4xl leading-tight tracking-tight">
							Transforming
							<br />
							Publishing.
						</h3>
					</div>

					{/* Card 3 - slide right to column 3 */}
					<div 
						className="rounded-[50px] bg-black text-white p-10 flex flex-col justify-between h-[450px]"
						style={{
							willChange: 'transform',
							transition: settled ? 'none' : 'transform 800ms cubic-bezier(0.22,1,0.36,1)',
							position: settled ? 'static' : 'absolute',
							left: settled ? 'auto' : '50%',
							top: settled ? 'auto' : 0,
							width: settled ? 'auto' : `${layout.col}px`,
							transform: settled
								? 'translate(0, 0)'
								: isVisible
									? `translate(calc(-50% + ${layout.right}px), 0)`
									: 'translate(-50%, 0)',
							zIndex: settled ? 1 : 2,
						}}
					>
						<img src="/images/card3.svg" alt="pattern" className="w-16 h-16 md:w-20 md:h-20" />
						<h3 className="mt-auto text-4xl leading-tight tracking-tight">
							Reclaiming
							<br />
							Canadian Media.
						</h3>
					</div>
				</div>
			</div>

			 
		</section>
	);
}