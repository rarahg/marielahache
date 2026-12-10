import { defineBoxConfig } from '@prncss-xyz/config/box'

const spaces = { file: './tokens.stylex.ts', export: 'spaces' } as const

export default defineBoxConfig({
	output: './Box.gen.tsx',
	props: {
		flex: {
			type: 'enum',
			values: {
				col: { display: 'flex', flexDirection: 'column' },
				row: { display: 'flex', flexDirection: 'row' },
			},
		},
		p: { type: 'token', ...spaces, properties: ['padding'] },
		px: {
			type: 'token',
			...spaces,
			properties: ['paddingLeft', 'paddingRight'],
		},
		py: {
			type: 'token',
			...spaces,
			properties: ['paddingBottom', 'paddingTop'],
		},
		gap: { type: 'token', ...spaces, properties: ['gap'] },
		align: {
			type: 'enum',
			values: {
				baseline: { alignItems: 'baseline' },
				center: { alignItems: 'center' },
				end: { alignItems: 'flex-end' },
				start: { alignItems: 'flex-start' },
				stretch: { alignItems: 'stretch' },
			},
		},
		justify: {
			type: 'enum',
			values: {
				around: { justifyContent: 'space-around' },
				between: { justifyContent: 'space-between' },
				center: { justifyContent: 'center' },
				end: { justifyContent: 'flex-end' },
				start: { justifyContent: 'flex-start' },
			},
		},
		size: {
			type: 'enum',
			values: {
				fullHeight: { height: '100%' },
				fullSize: { height: '100%', width: '100%' },
				fullWidth: { width: '100%' },
			},
		},
	},
})
