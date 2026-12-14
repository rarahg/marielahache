'use client'
import { Button } from '@base-ui/react'
import {
	ImageWithPlaceHolder,
	isoAssert,
	type ResponsiveImage,
} from '@prncss-xyz/react-utils'
import * as stylex from '@stylexjs/stylex'
import useEmblaCarousel, {
	type UseEmblaCarouselType,
} from 'embla-carousel-react'
import { useEffect, useState } from 'react'
import {
	FaChevronLeft,
	FaChevronRight,
	FaCircle,
	FaRegCircle,
} from 'react-icons/fa6'

import { Col, Row } from '@/layouts/Box'
import { breakpoints } from '@/layouts/tokens/breakpoints.stylex'
import { fontSizes } from '@/layouts/tokens/fontSizes.stylex'
import { spaces } from '@/layouts/tokens/spaces.stylex'

const styles = stylex.create({
	button: {
		display: {
			default: 'none',
			[breakpoints.md]: 'block',
		},
		flexShrink: 0,
	},
	container: {
		display: 'flex',
	},
	icon: {
		fontSize: fontSizes[3],
	},
	image: {
		height: 'auto',
		maxHeight: '80vh',
		maxWidth: '100%',
		objectFit: 'contain',
	},
	row: {
		width: '100%',
	},
	slide: {
		alignItems: 'center',
		display: 'flex',
		flexGrow: '0',
		flexShrink: '0',
		flexBasis: '100%',
		justifyContent: 'center',
		marginRight: spaces[5],
		minWidth: 0,
	},
	viewport: {
		cursor: 'pointer',
		minWidth: 0,
		overflow: 'hidden',
		width: {
			default: '100%',
			[breakpoints.md]: 'min(70vw, 40ch)',
		},
	},
})

function imageClassName() {
	const { className } = stylex.props(styles.image)
	isoAssert(className)
	return className
}

export function CarouselClient({ images }: { images: ResponsiveImage[] }) {
	const many = images.length > 1
	const [viewportRef, embla] = useEmblaCarousel({ loop: true, watchDrag: many })
	const [index, setIndex] = useState(0)
	useEffect(() => {
		if (!embla) return
		function update(api: NonNullable<UseEmblaCarouselType[1]>) {
			setIndex(api.selectedScrollSnap())
		}
		embla.on('select', update)
		return () => {
			embla.off('select', update)
		}
	}, [embla])
	if (images.length === 0) return null

	return (
		<Col align='center' gap='4' py='4'>
			<Row align='center' gap='4' justify='center' style={styles.row}>
				{many && (
					<Button
						aria-label='Previous image'
						onClick={() => embla?.scrollPrev()}
						{...stylex.props(styles.button)}
					>
						<FaChevronLeft style={{ color: 'white' }} />
					</Button>
				)}
				<Button
					aria-label='Next image'
					nativeButton={false}
					onClick={() => embla?.scrollNext()}
					ref={viewportRef}
					render={<div />}
					{...stylex.props(styles.viewport)}
				>
					<div {...stylex.props(styles.container)}>
						{images.map((image) => (
							<div key={image.src} {...stylex.props(styles.slide)}>
								<ImageWithPlaceHolder
									image={image}
									imgClassName={imageClassName()}
								/>
							</div>
						))}
					</div>
				</Button>
				{many && (
					<Button
						aria-label='Next image'
						onClick={() => embla?.scrollNext()}
						{...stylex.props(styles.button)}
					>
						<FaChevronRight />
					</Button>
				)}
			</Row>
			{many && (
				<Row align='center' gap='3' style={styles.icon}>
					{images.map((_, i) => (
						<Button
							aria-label={`Image ${i + 1}`}
							aria-pressed={i === index}
							key={i}
							onClick={() => embla?.scrollTo(i)}
						>
							{i === index ? (
								<FaCircle aria-hidden='true' size='0.6em' />
							) : (
								<FaRegCircle aria-hidden='true' size='0.6em' />
							)}
						</Button>
					))}
				</Row>
			)}
		</Col>
	)
}
