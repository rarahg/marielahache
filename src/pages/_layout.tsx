import { DevStyleXInject } from '@prncss-xyz/react-utils'
import * as stylex from '@stylexjs/stylex'
import type { ReactNode } from 'react'

import { NavigationProvider } from '@/components/NavLink'
import { PageMeta } from '@/components/PageMeta'
import { getPages } from '@/data/queries/pages'
import { site } from '@/data/queries/site'
import { Navigation } from '@/features/NavMenu'
import { Col } from '@/layouts/Box'
import { basePath } from '@/meta'

const { title, description } = site

const styles = stylex.create({
	root: {
		isolation: 'isolate',
		minHeight: '100vh',
	},
})

export default async function RootLayout({
	children,
}: {
	children: ReactNode
}) {
	const pages = await getPages()
	return (
		<NavigationProvider>
			<Col style={styles.root}>
				<PageMeta title={title} description={description} />
				<link
					rel='icon'
					type='image/png'
					href={basePath + 'images/favicon.png'}
				/>
				<DevStyleXInject />
				<Navigation
					data={{
						entries: pages.map(({ slug, title }) => ({
							title,
							to: '/' + slug,
						})),
						title,
					}}
				/>
				<Col align='center' as='main' p='4'>
					{children}
				</Col>
			</Col>
		</NavigationProvider>
	)
}

export async function getConfig() {
	return {
		render: 'static',
	} as const
}
