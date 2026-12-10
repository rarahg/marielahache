import * as stylex from '@stylexjs/stylex'

import { colors } from '@/layouts/tokens/colors.stylex'

export const colorStyles = stylex.create({
	direct: {
		backgroundColor: colors.background,
		color: colors.text,
	},
	navLink: {
		backgroundColor: {
			default: colors.background,
			':is([aria-current="page"])': colors.text,
		},
		color: {
			default: colors.text,
			':is([aria-current="page"])': colors.background,
		},
	},
})
