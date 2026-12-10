import { create, props } from '@stylexjs/stylex'

import { getResponsiveImage } from '@/images/getResponsiveImage'
import { OptimizedImage } from '@/images/OptimizedImage'

import { ElemProps } from './types'

const styles = create({
	base: {
		padding: '0.5rem',
	},
})

export async function Img({
	alt,
	src,
	style,
	...rest
}: ElemProps<'div'> & ElemProps<'img'>) {
	if (src) {
		const image = await getResponsiveImage(src, alt)
		return (
			<OptimizedImage image={image} {...rest} {...props(styles.base, style)} />
		)
	}
	return <img alt={alt} {...rest} {...props(styles.base, style)} />
}
