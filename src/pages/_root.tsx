import * as stylex from '@stylexjs/stylex'
import type { ReactNode } from 'react'

import { site } from '@/data/queries/site'
import { colors } from '@/layouts/tokens/colors.stylex'
import { fontFamilies } from '@/layouts/tokens/fontFamilies.stylex'

import '@prncss-xyz/react-utils/reset.css'
import './globals.css'

type RootElementProps = { children: ReactNode }

const styles = stylex.create({
	root: {
		backgroundColor: colors.background,
		color: colors.text,
		fontFamily: fontFamilies.base,
		scrollbarGutter: 'stable',
	},
})

export default async function RootElement({ children }: RootElementProps) {
	return (
		<html lang={site.lang} {...stylex.props(styles.root)}>
			<head>
				<meta name='viewport' content='width=device-width, initial-scale=1' />
			</head>
			<body>{children}</body>
		</html>
	)
}

export async function getConfig() {
	return {
		render: 'static',
	} as const
}
