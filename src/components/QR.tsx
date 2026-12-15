import * as stylex from '@stylexjs/stylex'
import qr from 'qrcode'
import { type ComponentProps } from 'react'

import { Col } from '@/layouts/Box'
import { A } from '@/layouts/elements/A'
import { fontSizes } from '@/layouts/tokens/fontSizes.stylex'
import { basePath, baseUrl } from '@/meta'

const styles = stylex.create({
	legend: {
		fontSize: fontSizes[3],
	},
	qr: {
		objectFit: 'cover',
		width: '50vh',
	},
})

async function QRCode({
	alt,
	href,
	...props
}: Omit<ComponentProps<'img'>, 'src'> & { href: string }) {
	const src = await qr.toDataURL(
		new URL(href.replace(/^\//, basePath), baseUrl).href,
	)
	return <img {...props} alt={alt} src={src} />
}

export function QRView({ href, name }: { href: string; name: string }) {
	return (
		<Col align='center' gap='5'>
			<QRCode alt={name} href={href} {...stylex.props(styles.qr)} />
			<A href={href} style={styles.legend}>
				{name}
			</A>
		</Col>
	)
}
