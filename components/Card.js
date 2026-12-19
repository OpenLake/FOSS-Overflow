export function Card({ icon: Icon, title, children }) {
	return (
		<div className="panel p-6 transition-colors hover:border-neoncyan/50">
			<span className="flex items-center justify-center h-12 w-12 rounded-lg bg-electric/20 border border-neoncyan/30">
				<Icon className="text-neoncyan w-6" />
			</span>
			<dt className="mt-5 text-lg font-display font-semibold text-white">
				{title}
			</dt>
			<dd className="mt-2 text-base text-[color:var(--muted)]">{children}</dd>
		</div>
	);
}
