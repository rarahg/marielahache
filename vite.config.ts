import { fileURLToPath } from 'node:url'

import { buildBasePath } from '@prncss-xyz/react-utils/vite'
import stylex from '@stylexjs/unplugin'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite-plus'

import fmt from './oxfmt.config'
import lint from './oxlint.config'
import {
	stylexLightningCssOptions,
	stylexRootCssInjectionTarget,
} from './stylex.config'

const sourceInputs = [
	'tsconfig.json',
	'vite.config.ts',
	'package.json',
	'pnpm-workspace.yaml',
	'**/src/**/*.{js,ts,jsx,tsx,css,woff2}',
	'public/images/**',
	'public/robots.txt',
]

const buildEnv = [
	'AIRTABLE_TOKEN',
	'VITE_GITHUB_REPOSITORY',
	'VITE_BASE_URL',
	'VITE_BASE_PATH',
]

export default defineConfig({
	build: {
		assetsInlineLimit: (file) => file.endsWith('.woff2') || undefined,
		rollupOptions: {
			external: (id) =>
				[
					'virtual:stylex:css-only',
					'sharp',
					'rehype-mermaid',
					'mermaid-isomorphic',
					'playwright-core',
				].some((pkg) => id === pkg || id.startsWith(`${pkg}/`)),
		},
	},
	fmt,
	lint,
	optimizeDeps: {
		exclude: ['@prncss-xyz/react-utils'],
	},
	plugins: [
		// the StyleX Vite plugin (@stylexjs/unplugin), keeps file watchers and cause the Vite dev server to keep alive when tests have completed
		process.env.VITEST
			? null
			: stylex.vite({
					env: {
						basePath: buildBasePath(process.env),
					},
					aliases: {
						'@/*': [fileURLToPath(new URL('./src/*', import.meta.url))],
					},
					devMode: 'css-only',
					devPersistToDisk: true,
					lightningcssOptions: stylexLightningCssOptions,
					cssInjectionTarget: stylexRootCssInjectionTarget,
					runtimeInjection: false,
					useCSSLayers: { before: ['reset'] },
				}),
		react({ compiler: true }),
	],
	resolve: {
		alias: {
			'@': fileURLToPath(new URL('./src', import.meta.url)),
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
					env: buildEnv,
				},
			},
			tsc: {
				cache: {
					input: sourceInputs,
				},
				command: 'tsc --noEmit',
				dependsOn: ['build'],
			},
			'tsc:changed': {
				cache: {
					input: sourceInputs,
				},
				command: 'tsc --noEmit',
			},
			'test:e2e': {
				cache: {
					input: [
						...sourceInputs,
						'playwright.config.ts',
						'spec/**/*.spec.tsx',
					],
					env: buildEnv,
				},
				command: 'playwright test',
				dependsOn: ['build'],
			},
			'test:e2e:changed': {
				command: 'playwright test --only-changed',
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
				// Cancelling parallel tasks can orphan Playwright's web server and
				// keep the runner's output pipes open after a test failure.
				cache: false,
				command: [
					'vp run test:units',
					'vp run check:knip',
					'vp run check:box',
					'vp run build',
					'vp run check',
					'vp run tsc',
					'vp run test:e2e',
				],
			},
			pre_commit: {
				cache: false,
				command: [
					'vp run test:units:changed',
					'vp run check:knip',
					'vp run check:box',
					'vp run build',
					'vp run tsc:changed',
					'vp run test:e2e:changed',
				],
			},
		},
	},
	staged: {
		'*': 'vp check --fix',
	},
	test: {
		coverage: {
			exclude: ['**/src/**/*.test.{js,ts,jsx,tsx}'],
			provider: 'v8',
			reporter: ['text', 'json'],
		},
		globals: true,
		include: ['**/src/**/*.test.{js,ts,jsx,tsx}'],
		passWithNoTests: true,
		pool: 'forks',
	},
})
