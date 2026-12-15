'use client'

import * as stylex from '@stylexjs/stylex'

import { breakpoints } from '@/layouts/tokens/breakpoints.stylex'
import { colors } from '@/layouts/tokens/colors.stylex'
import { fontWeights } from '@/layouts/tokens/fontWeights.stylex'

import type { Data } from './data'
import { NavBar } from './NavBar'
import { NavOverlay } from './NavOverlay'

const styles = stylex.create({
	base: {
		backgroundColor: colors.background,
		fontWeight: fontWeights.semi,
		position: 'sticky',
		top: 0,
		zIndex: 1,
	},
	md: {
		display: {
			default: 'block',
			[breakpoints.md]: 'none',
		},
	},
	sm: {
		display: {
			default: 'none',
			[breakpoints.md]: 'block',
		},
	},
})

export function Navigation({ data }: { data: Data }) {
	return (
		<>
			<div {...stylex.props(styles.md, styles.base)}>
				<NavOverlay data={data} />
			</div>
			<div {...stylex.props(styles.sm, styles.base)}>
				<NavBar data={data} />
			</div>
		</>
	)
}
