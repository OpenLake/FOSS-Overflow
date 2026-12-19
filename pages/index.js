import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import { CheckIcon } from '@heroicons/react/24/outline';
import dynamic from 'next/dynamic';
import { Card } from '../components/Card';
import { FlexAccordion } from '../components/FlexAccordion';
import { whyApplyData } from '../content/why-apply';
import { eligibilityData } from '../content/eligibility';
import { achievementsData } from '../content/achievements';
import { eventFormatData } from '../content/event-format';
import openlake from '../public/openlake.png';
import fossclub from '../public/fossclub.png';
import fossMark from '../public/foss-mark.webp';

const Timeline = dynamic(
	() => import('../components/Timeline').then(m => m.Timeline),
	{ ssr: false }
);

const DISCORD = 'https://discord.gg/xPR5ZuGWP2';

function SectionHeading({ label, children }) {
	return (
		<div className="mb-8">
			<p className="section-label mb-2">{label}</p>
			<h2 className="font-display text-3xl md:text-4xl font-bold text-white">
				{children}
			</h2>
		</div>
	);
}

export default function Index() {
	return (
		<>
			<Head>
				<title>FOSS Overflow 26-27</title>
			</Head>

			{/* ---------- Hero ---------- */}
			<section className="hero-wave">
				<div className="relative container mx-auto max-w-4xl px-4 py-28 md:py-36 text-center">
					<Image
						src={fossMark}
						alt="FOSS Overflow"
						width={88}
						height={72}
						priority
						className="mx-auto mb-6"
					/>
					<p className="section-label">OpenLake · IIT Bhilai</p>
					<h1 className="font-display font-bold tracking-tight text-white mt-4 text-5xl md:text-7xl leading-[0.95]">
						FOSS OVERFLOW
					</h1>
					<p className="mx-auto mt-6 max-w-2xl text-lg md:text-xl text-[color:var(--muted)]">
						A two-month open-source mentorship program by OpenLake, IIT Bhilai —
						build real-world projects under experienced mentors and get ready
						for GSoC, Linux Foundation Mentorship, and Outreachy.
					</p>
					<div className="mt-9 flex flex-wrap items-center justify-center gap-4">
						<Link
							href="/apply"
							className="btn-primary no-underline text-lg py-3.5 px-9 rounded-full"
						>
							Apply
						</Link>
						<a
							href={DISCORD}
							target="_blank"
							rel="noopener noreferrer"
							className="btn-ghost no-underline text-lg py-3.5 px-9 rounded-full"
						>
							Join Discord
						</a>
					</div>
				</div>

				{/* gradient wave line */}
				<svg
					className="wave-line block w-full h-16 md:h-24"
					viewBox="0 0 1200 120"
					preserveAspectRatio="none"
					aria-hidden
				>
					<defs>
						<linearGradient id="wave" x1="0" x2="1" y1="0" y2="0">
							<stop offset="0%" stopColor="#37c7ff" />
							<stop offset="50%" stopColor="#1e50e6" />
							<stop offset="100%" stopColor="#8b5cf6" />
						</linearGradient>
					</defs>
					<path
						d="M0,70 C150,10 300,110 450,60 C600,10 750,110 900,60 C1050,20 1150,80 1200,55"
						fill="none"
						stroke="url(#wave)"
						strokeWidth="2.5"
					/>
				</svg>
			</section>

			{/* ---------- About ---------- */}
			<section className="container mx-auto max-w-4xl px-4 py-16 md:py-24">
				<SectionHeading label="About">What is FOSS Overflow?</SectionHeading>
				<p className="text-lg text-[color:var(--muted)] max-w-prose">
					FOSS Overflow is an open-source program hosted by{' '}
					<span className="text-white">OpenLake, IIT Bhilai</span>, created for
					open-source enthusiasts and beginners eager to sharpen their
					development skills through hands-on experience.
				</p>
				<div className="mt-8">
					<FlexAccordion
						items={[
							{
								title: 'Two-month program',
								body: 'A mentorship program that builds technical talent through real-world open-source projects.',
							},
							{
								title: 'Career-focused',
								body: 'Training that prepares you for GSoC, Linux Foundation Mentorship, and Outreachy.',
							},
							{
								title: 'Proven impact',
								body: '10+ FOSS Overflow mentees have gone on to GSoC over the past three years.',
							},
						]}
						defaultIndex={0}
					/>
				</div>
			</section>

			{/* ---------- Past Achievements ---------- */}
			<section className="container mx-auto max-w-5xl px-4 py-16 md:py-24">
				<SectionHeading label="Past achievements">
					Four editions of momentum
				</SectionHeading>
				<FlexAccordion
					items={achievementsData.map(item => ({
						figure: item.figure,
						title: item.label,
						body: item.description,
					}))}
					defaultIndex={0}
				/>
			</section>

			{/* ---------- Program Benefits ---------- */}
			<section className="container mx-auto max-w-5xl px-4 py-16 md:py-24">
				<SectionHeading label="Program benefits">
					Why you should apply
				</SectionHeading>
				<dl className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
					{whyApplyData.map(item => (
						<Card key={item.title} title={item.title} icon={item.icon}>
							{item.description}
						</Card>
					))}
				</dl>
			</section>

			{/* ---------- How to Apply ---------- */}
			<section className="container mx-auto max-w-4xl px-4 py-16 md:py-24">
				<SectionHeading label="How to apply">Getting started</SectionHeading>
				<ol className="space-y-4">
					{[
						'Write up to three proposals for the projects you want to work on.',
						'Each proposal should say what you want to build and how you plan to get there.',
						'Discuss freely with project mentors and the organising team on Discord while you draft.',
					].map((step, i) => (
						<li key={step} className="panel p-5 flex gap-4">
							<span className="font-mono-accent text-neoncyan font-bold">
								0{i + 1}
							</span>
							<span className="text-[color:var(--muted)]">{step}</span>
						</li>
					))}
				</ol>
				<div className="mt-8 flex flex-wrap items-center justify-center gap-4">
					<Link
						href="/apply"
						className="btn-primary no-underline text-lg py-3.5 px-9 rounded-full"
					>
						Apply
					</Link>
					<a
						href={DISCORD}
						target="_blank"
						rel="noopener noreferrer"
						className="btn-ghost no-underline text-lg py-3.5 px-9 rounded-full"
					>
						Join Discord
					</a>
				</div>
			</section>

			{/* ---------- Eligibility ---------- */}
			<section className="container mx-auto max-w-4xl px-4 py-16 md:py-24">
				<SectionHeading label="Eligibility">Who can take part</SectionHeading>
				<dl className="grid gap-6 md:grid-cols-2">
					{eligibilityData.map(item => (
						<div key={item.title} className="panel p-5 flex gap-3">
							<CheckIcon className="h-6 w-6 shrink-0 text-neoncyan" />
							<div>
								<dt className="font-display font-semibold text-white">
									{item.title}
								</dt>
								<dd className="mt-1 text-[color:var(--muted)]">
									{item.description}
								</dd>
							</div>
						</div>
					))}
				</dl>
			</section>

			{/* ---------- Event Format ---------- */}
			<section className="container mx-auto max-w-4xl px-4 py-16 md:py-24">
				<SectionHeading label="Event format">How the program runs</SectionHeading>
				<div className="grid gap-5 md:grid-cols-2">
					{eventFormatData.map(item => (
						<div key={item.title} className="panel p-6">
							<h3 className="font-display text-lg font-semibold text-white">
								{item.title}
							</h3>
							<p className="mt-2 text-[color:var(--muted)]">
								{item.description}
							</p>
						</div>
					))}
				</div>
			</section>

			{/* ---------- Timeline ---------- */}
			<section className="container mx-auto max-w-4xl px-4 py-16 md:py-24">
				<SectionHeading label="Timeline">Program schedule</SectionHeading>
				<p className="text-[color:var(--muted)] mb-8">
					Dates for the 26&ndash;27 edition will be announced soon. Join the
					Discord to be the first to know.
				</p>
				<Timeline />
			</section>

			{/* ---------- Sponsors ---------- */}
			<section className="container mx-auto max-w-4xl px-4 py-16 md:py-24">
				<div className="panel p-8 md:p-12 text-center">
					<p className="section-label">Sponsors</p>
					<h2 className="font-display text-3xl md:text-4xl font-bold text-white mt-3">
						Partner with FOSS Overflow
					</h2>
					<p className="mx-auto mt-4 max-w-2xl text-[color:var(--muted)]">
						Back a growing developer community at OpenLake, IIT Bhilai. Sponsors
						gain visibility among open-source enthusiasts, early access to a
						talent pipeline, and a clear stake in open-source development.
					</p>

					<div className="panel mt-8 p-6 md:p-7 text-left max-w-2xl mx-auto">
						<div className="flex items-center gap-3">
							<h3 className="font-display text-xl font-semibold text-white">
								Project Partner
							</h3>
							<span className="font-mono-accent text-xs px-2.5 py-1 rounded-full bg-electric/20 border border-neoncyan/40 text-neoncyan">
								No cost
							</span>
						</div>
						<p className="mt-3 text-[color:var(--muted)]">
							Contribute one problem statement and one mentor (about 2 hours a
							week). You get a named project in the program, first look at the
							contributors who work on it, and a slot at the Final Showcase.
						</p>
					</div>

					<a
						href="mailto:ashishdash2410@gmail.com?subject=FOSS%20Overflow%20Sponsorship"
						className="btn-primary no-underline inline-block mt-7 text-lg py-3.5 px-9 rounded-full"
					>
						Get in touch
					</a>
					<p className="mt-3 text-sm text-[color:var(--muted)]">
						Sponsorship enquiries:{' '}
						<a
							href="mailto:ashishdash2410@gmail.com"
							className="text-neoncyan no-underline"
						>
							ashishdash2410@gmail.com
						</a>
					</p>

					<div className="mt-10 pt-8 border-t border-[color:var(--line)]">
						<p className="section-label mb-5">Community partners</p>
						<div className="flex flex-wrap justify-center items-center gap-5">
							{[
								{ src: openlake, alt: 'OpenLake' },
								{ src: fossclub, alt: 'FOSS Club' },
							].map(partner => (
								<div
									key={partner.alt}
									className="bg-white rounded-xl px-5 py-3 flex items-center justify-center"
								>
									<Image
										src={partner.src}
										alt={partner.alt}
										style={{ height: 36, width: 'auto' }}
									/>
								</div>
							))}
						</div>
					</div>
				</div>
			</section>

			{/* ---------- Footer ---------- */}
			<footer className="border-t border-[color:var(--line)] py-10 text-center">
				<p className="font-display font-bold text-white">FOSS OVERFLOW</p>
				<a
					href="https://www.fossoverflow.dev"
					className="font-mono-accent text-sm text-neoncyan no-underline"
				>
					www.fossoverflow.dev
				</a>
			</footer>
		</>
	);
}
