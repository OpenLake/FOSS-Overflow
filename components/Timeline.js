import { timelineData } from '../content/timeline';

// Neon vertical spine matching the brochure: a cyan->violet line with glowing
// nodes, phases alternating left/right on desktop and stacked on mobile.
export function Timeline() {
	return (
		<div className="relative mx-auto max-w-3xl py-4">
			{/* the spine */}
			<div
				className="absolute top-0 bottom-0 w-[2px] left-4 md:left-1/2 md:-translate-x-1/2"
				style={{
					background:
						'linear-gradient(180deg, #37c7ff, #1e50e6 50%, #8b5cf6)',
					boxShadow: '0 0 12px rgba(55,199,255,0.6)',
				}}
			/>
			<ul className="space-y-8">
				{timelineData.map(({ title, date }, idx) => {
					const left = idx % 2 === 0;
					return (
						<li
							key={idx}
							className={`relative flex ${
								left ? 'md:justify-start' : 'md:justify-end'
							}`}
						>
							{/* node */}
							<span
								className="absolute top-5 h-3 w-3 rounded-full left-4 -translate-x-1/2 md:left-1/2"
								style={{
									background: '#37c7ff',
									boxShadow: '0 0 10px 2px rgba(55,199,255,0.8)',
								}}
							/>
							<div
								className={`panel p-4 ml-12 md:ml-0 w-full md:w-[calc(50%-2.5rem)] ${
									left ? 'md:text-right' : ''
								}`}
							>
								<h3 className="font-display text-lg font-semibold text-white">
									{title}
								</h3>
								<p className="section-label mt-1">{date}</p>
							</div>
						</li>
					);
				})}
			</ul>
		</div>
	);
}
