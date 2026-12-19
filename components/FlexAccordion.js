// CSS-only "flex carousel": a row of panels where the hovered/focused one
// expands and the rest collapse. No JS, no dependencies — styles live in
// globals.css (.fa-*). One panel (defaultIndex) starts expanded.
export function FlexAccordion({ items, defaultIndex = 0 }) {
	return (
		<div className="fa">
			{items.map((item, i) => (
				<div
					key={item.title}
					className={`fa-panel${i === defaultIndex ? ' fa-panel--default' : ''}`}
					tabIndex={0}
				>
					<div className="fa-inner">
						{item.figure && <span className="fa-figure">{item.figure}</span>}
						<h3 className="fa-title">{item.title}</h3>
						<p className="fa-detail">{item.body}</p>
					</div>
				</div>
			))}
		</div>
	);
}
