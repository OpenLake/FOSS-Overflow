import { useState } from 'react';
import Head from 'next/head';
// import { ExternalLinkIcon } from '@heroicons/react/24/outline';
import { projectData } from '../content/projects';
import { LinkIcon } from '@heroicons/react/24/outline';

function ExternalLink({ href, children, useIcon = true }) {
	return (
		<a
			className="text-neoncyan hover:text-white inline-flex items-center gap-1"
			href={href}
			target="_blank"
			rel="noopener noreferrer"
		>
			{children} {useIcon && <LinkIcon width="1rem" />}
		</a>
	);
}

function ListOfLinks({ links, children }) {
	if (!links) return null;
	return (
		<div className="flex gap-2 mt-2">
			<span className="text-base text-[color:var(--muted)]">{children} </span>
			{Object.keys(links).map(key => (
				<ExternalLink href={links[key]} key={key} useIcon={false}>
					{key}
				</ExternalLink>
			))}
		</div>
	);
}

export default function Projects() {
	const [searchTerm, setSearchTerm] = useState('');
	const [selectedFilter, setSelectedFilter] = useState('');

	const filteredProjects = projectData.filter(item => {
		const titleMatch = item.title
			.toLowerCase()
			.includes(searchTerm.toLowerCase());
		const tagMatch = selectedFilter
			? item.tags?.includes(selectedFilter)
			: true;
		return titleMatch && tagMatch;
	});

	const handleSearchChange = e => {
		setSearchTerm(e.target.value);
	};

	const handleFilterChange = e => {
		setSelectedFilter(e.target.value);
	};
	return (
		<>
			<Head>
				<title>Projects | FOSS Overflow</title>
			</Head>
			<div className="grid md:grid-cols-2 gap-4 list-none max-w-screen-md mx-auto mt-8 mb-16 px-4">
				<div className="mb-4 relative">
					<input
						type="text"
						placeholder="Search by title..."
						value={searchTerm}
						onChange={handleSearchChange}
						className="bg-navy/40 text-white placeholder:text-slate-500 border border-[color:var(--line)] p-2 w-full rounded-md focus:outline-none focus:border-neoncyan transition-all duration-300"
					/>
					{searchTerm && (
						<button
							onClick={() => setSearchTerm('')}
							className="absolute top-1/2 right-3 transform -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
						>
							&#x2715;
						</button>
					)}
				</div>
				<div className="mb-8 text-center relative">
					<select
						value={selectedFilter}
						onChange={handleFilterChange}
						className="bg-navy text-white border border-[color:var(--line)] p-2 rounded-md w-full appearance-none focus:outline-none focus:border-neoncyan transition-all duration-300"
					>
						<option value="">Filter by Tag</option>
						<option value="">None</option>
						<option value="react">React</option>
						<option value="web">Web</option>
						<option value="android">Android</option>
						<option value="nodejs">Node.js</option>
						<option value="python">Python</option>
						<option value="django">Django</option>
						<option value="mysql">MySQL</option>
						<option value="javascript">Javascript</option>
					</select>
					<div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-400">
						<svg
							className="fill-current h-4 w-4"
							xmlns="http://www.w3.org/2000/svg"
							viewBox="0 0 20 20"
						>
							<path d="M5 7l5 5 5-5z" />
						</svg>
					</div>
				</div>
				{filteredProjects.map(item => (
					<div
						href={item.url}
						target="_blank"
						key={item.title}
						className="flex flex-col panel p-4 transition-colors duration-300 hover:border-neoncyan/50"
					>
						<h2 className="text-lg lg:text-xl mb-2 font-display font-semibold text-white">
							{item.title}
						</h2>
						<p className="flex-1 text-base text-[color:var(--muted)]">
							{item.description}
						</p>
						<div className="flex gap-3 mt-2">
							{item.wiki && <ExternalLink href={item.wiki}>Wiki</ExternalLink>}
							{item.github && (
								<ExternalLink href={item.github}>GitHub</ExternalLink>
							)}
						</div>
						<ListOfLinks links={item.mentors}>Mentors:</ListOfLinks>
						<ListOfLinks links={item.students}>Students:</ListOfLinks>
						{item.tags?.length > 0 && (
							<div className="flex flex-wrap gap-2 mt-2">
								{item.tags.map(tag => (
									<span
										key={tag}
										className="bg-electric/15 text-neoncyan border border-[color:var(--line)] px-2 py-1 rounded-md text-sm"
									>
										{tag}
									</span>
								))}
							</div>
						)}
					</div>
				))}
			</div>
		</>
	);
}
