import { createResponsiveImage } from '@prncss-xyz/react-utils/node'

import { basePath } from '@/basePath'

import { CarouselClient } from './CarouselClient'

const getResponsiveImage = createResponsiveImage({
	output: {
		dir:
			process.env.NODE_ENV === 'development'
				? './public/gen/'
				: './dist/public/gen/',
		publicPrefix: `${basePath}gen/`,
	},
	widths: [640, 1024, 1920],
})

export async function Carousel({
	alt,
	images,
}: {
	alt: string
	images: string[]
}) {
	const respImages = await Promise.all(
		images.map((image) => getResponsiveImage(image, alt)),
	)
	return <CarouselClient images={respImages} />
}
