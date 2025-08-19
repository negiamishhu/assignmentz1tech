export default function Header() {
	return (
		<header className="relative">
			{/* Hiring banner */}
			<div className="w-full bg-black text-white text-center text-[13px] md:text-sm py-3">
				Help shape the future of digital journalism — we’re hiring!
			</div>

			{/* Header row with background grid lines */}
			<div className="relative bg-[#f8f8f2] px-10 py-5 overflow-hidden border-b border-black/10">
				<div
					className="pointer-events-none absolute inset-0 z-0"
					style={{
						backgroundImage:
							'linear-gradient(to right, rgba(0,0,0,0.12), rgba(0,0,0,0.12)), linear-gradient(to right, rgba(0,0,0,0.12), rgba(0,0,0,0.12)), linear-gradient(to right, rgba(0,0,0,0.12), rgba(0,0,0,0.12))',
						backgroundSize: '1px 100%, 1px 100%, 1px 100%',
						backgroundRepeat: 'no-repeat',
						backgroundPosition: '25% 0, 50% 0, 75% 0',
					}}
				/>
				<div className="relative z-10 flex items-center justify-between">
					<a aria-label="PostLabs home" href="#" className="flex items-center gap-3 text-black">
						<img src="/images/logo.svg" alt="PostLabs logo" className="h-6 w-auto" /> 
					</a>
					<p className="hidden md:block max-w-md text-[15px] leading-6 text-neutral-900/90">
						We’re building the backbone of Canadian digital media — a next‑gen platform that gives creators the tools to thrive.
					</p>
				</div>
			</div>
		</header>
	)
}


