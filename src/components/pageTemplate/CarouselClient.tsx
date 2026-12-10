'use client'
import { Button } from '@base-ui/react'
import {
	ImageWithPlaceHolder,
	isoAssert,
	type ResponsiveImage,
} from '@prncss-xyz/react-utils'
import { create, props } from '@stylexjs/stylex'
import { useState } from 'react'
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa6'

import { fontSizes } from '@/components/tokens.stylex'

import { Col, Row } from '../Box'
import { useRegisterSwipe } from '../useRegisterSwipe'

const symbols = {
	circle: '○',
	disc: '●',
}

const styles = create({
	atopContainer: {
		display: 'inline-grid',
		placeItems: 'center',
	},
	atopContent: {
		gridColumnStart: '1',
		gridRowStart: '1',
	},
	button: {
		flexShrink: 0,
	},
	icon: {
		fontSize: fontSizes[3],
	},
	image: {
		height: 'auto',
		maxHeight: '80vh',
		maxWidth: 'min(70vw, 40ch)',
		objectFit: 'contain',
	},
	invisible: {
		opacity: 0,
	},
})

function imageClassName() {
	const { className } = props(styles.image)
	isoAssert(className)
	return className
}

export function CarouselClient({ images }: { images: ResponsiveImage[] }) {
	const [index, setIndex] = useState(0)
	function move(delta: number) {
		setIndex((last) => {
			const next = last + delta
			if (next < 0) return next + images.length
			if (next >= images.length) return next - images.length
			return next
		})
	}
	const swipeHandlers = useRegisterSwipe({ onSwipeX: move })
	if (images.length === 0) return null
	const image = images[index]
	if (!image) throw new Error('No image')

	const many = images.length > 1
	return (
		<Col align='center' gap={2} py={4}>
			<Row align='center' gap={4}>
				{many && (
					<Button
						aria-label='Previous image'
						onClick={() => move(-1)}
						{...props(styles.button)}
					>
						<FaChevronLeft style={{ color: 'white' }} />
					</Button>
				)}
				<div {...props(styles.atopContainer)}>
					{images.map((image, i) => (
						<div
							key={image.src}
							{...swipeHandlers}
							{...props(styles.atopContent, i !== index && styles.invisible)}
						>
							<ImageWithPlaceHolder
								image={image}
								imgClassName={imageClassName()}
							/>
						</div>
					))}
				</div>
				{many && (
					<Button
						aria-label='Next image'
						onClick={() => move(1)}
						{...props(styles.button)}
					>
						<FaChevronRight />
					</Button>
				)}
			</Row>
			{many && (
				<Row style={styles.icon}>
					{images.map((_, i) => (
						<Button aria-hidden='true' key={i} onClick={() => setIndex(i)}>
							{i === index ? symbols.disc : symbols.circle}
						</Button>
					))}
				</Row>
			)}
		</Col>
	)
}
