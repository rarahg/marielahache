import path from 'node:path'
import { fileURLToPath } from 'node:url'

import stylex from '@stylexjs/unplugin'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite-plus'

import fmt from './oxfmt.config'
import lint from './oxlint.config'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

const sourceInputs = [
	'tsconfig.json',
	'vite.config.ts',
	'waku.config.ts',
	'package.json',
	'pnpm-workspace.yaml',
	'**/src/**/*.{js,ts,jsx,tsx,css,woff2}',
	'public/images/**',
	'public/robots.txt',
]

export default defineConfig({
	build: {
		assetsInlineLimit: (file) => file.endsWith('.woff2') || undefined,
		rollupOptions: {
			external: (id) =>
				[
					'sharp',
					'rehype-mermaid',
					'mermaid-isomorphic',
					'playwright-core',
				].some((pkg) => id === pkg || id.startsWith(`${pkg}/`)),
		},
	},
	define: {
		'import.meta.vitest': 'undefined',
	},
	fmt,
	lint,
	plugins: [
		process.env.VITEST
			? null
			: stylex.vite({
					aliases: {
						'@/*': [path.resolve(__dirname, 'src/*')],
					},
					dev: process.env.NODE_ENV === 'development',
					devMode: 'css-only',
					cssInjectionTarget: (fileName) =>
						/(^|\/)_layout-[^/]+\.css$/.test(fileName),
					devPersistToDisk: true,
					runtimeInjection: false,
				}),
		react({ compiler: true }),
	],
	resolve: {
		alias: {
			'@': path.resolve(__dirname, './src'),
		},
	},
	run: {
		tasks: {
			check: {
				command: 'vp check',
				dependsOn: ['build'],
			},
			staged: {
				command: 'vp staged',
			},
			commitlint: {
				command: 'commitlint --edit',
			},
			start: {
				command: 'waku start',
				dependsOn: ['build'],
			},
			build: {
				command: 'waku build',
				cache: {
					output: ['dist/**'],
					input: sourceInputs,
					env: [
						'DEV',
						'NODE_ENV',
						'AIRTABLE_TOKEN',
						'VITE_GITHUB_REPOSITORY',
						'VITE_BASE_URL',
						'VITE_BASE_PATH',
					],
				},
			},
			tsc: {
				cache: {
					input: sourceInputs,
				},
				command: 'tsc --noEmit',
			},
			'test:units': {
				cache: {
					input: sourceInputs,
				},
				command: 'vp test',
			},
			'test:units:changed': {
				command: 'vp test --changed',
			},
			ci: {
				cache: false,
				command: [
					'vp run test:units',
					'vp run check:box',
					'vp run build',
					'vp run check',
					'vp run tsc',
				],
			},
			pre_commit: {
				cache: false,
				command: [
					'vp run test:units:changed',
					'vp run check:box',
					'vp run build',
					'vp run tsc',
				],
			},
		},
	},
	ssr: {
		external: ['sharp'],
	},
	staged: {
		'*': 'vp check --fix',
	},
	test: {
		coverage: {
			provider: 'v8',
			reporter: ['text', 'json'],
		},
		environment: 'jsdom',
		globals: true,
		includeSource: ['src/**/*.{js,ts}'],
		passWithNoTests: true,
	},
})
