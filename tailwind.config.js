/** @type {import('tailwindcss/tailwind-config').TailwindConfig} */
module.exports = {
	important: true,
	content: [
		'./pages/**/*.{js,ts,jsx,tsx}',
		'./components/**/*.{js,ts,jsx,tsx}',
	],
	theme: {
		extend: {
			fontFamily: {
				sans: ['Inter', 'sans-serif'],
				display: ['Chakra Petch', 'Inter', 'sans-serif'],
				mono: ['JetBrains Mono', 'monospace'],
			},
			colors: {
				ink: '#03040a',
				navy: '#0a1430',
				electric: '#1e50e6',
				neoncyan: '#37c7ff',
				neonviolet: '#8b5cf6',
			},
		},
	},
	plugins: [require('@tailwindcss/typography')],
};
