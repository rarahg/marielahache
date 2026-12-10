import { DevStyleXInject } from '@prncss-xyz/react-utils'
import { create, props } from '@stylexjs/stylex'
import { ReactNode } from 'react'

import { colorStyles } from '@/components/sharedStyles'

const styles = create({
	root: {
		isolation: 'isolate',
		minHeight: '100vh',
	},
})

export function BaseLayout({ children }: { children: ReactNode }) {
	return (
		<>
			<DevStyleXInject />
			<div {...props(colorStyles.direct, styles.root)}>{children}</div>
		</>
	)
}
