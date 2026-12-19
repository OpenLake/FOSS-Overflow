import Head from 'next/head';
import Link from 'next/link';

export default function Apply() {
	return (
		<>
			<Head>
				<title>Apply | FOSS Overflow</title>
			</Head>
			<div className="prose lg:prose-xl mx-auto px-4 mt-8">
				<h4>How to apply?</h4>
				<ul>
					<li>
						The participants should write a maximum of 2 proposals for the
						projects that they wish to be a part of.
					</li>
					<li>
						Proposals must include what the participant wants to implement and
						how they plan to achieve it.
					</li>
					<li>
						The participants are free to discuss with the project mentors or the
						organizing team via Discord while drafting their proposal.
					</li>
					<li>
						In case the below embedded form takes time to load, please click on
						the button &#39;Apply Now&#39;
					</li>
				</ul>

				<div className="flex flex-wrap items-center justify-center gap-4 not-prose">
					<a
						className="btn-ghost no-underline text-lg py-3.5 px-9 rounded-full"
						target="_blank"
						rel="noreferrer noopener"
						href="https://discord.gg/xPR5ZuGWP2"
					>
						Join Discord
					</a>
					<span className="btn-ghost opacity-60 cursor-default text-lg py-3.5 px-9 rounded-full">
						Applications open soon
					</span>
				</div>

				{/* <iframe
					className="mx-auto"
					src="https://docs.google.com/forms/d/e/1FAIpQLSeRkV2KCC4Px-7Zd0em0Bv6mFu6Kar9geCbs1HujyudYa-v2A/viewform?embedded=true"
					width="100%"
					height="1780"
					frameborder="0"
					marginheight="0"
					marginwidth="0"
				>
					Loading…
				</iframe> */}
			</div>
		</>
	);
}
