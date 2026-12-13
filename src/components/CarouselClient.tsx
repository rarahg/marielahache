'use client'
import { Button } from '@base-ui/react'
import {
	ImageWithPlaceHolder,
	isoAssert,
	type ResponsiveImage,
	useRegisterSwipe,
} from '@prncss-xyz/react-utils'
import * as stylex from '@stylexjs/stylex'
import { useState } from 'react'
import {
	FaChevronLeft,
	FaChevronRight,
	FaCircle,
	FaRegCircle,
} from 'react-icons/fa6'

import { Col, Row } from '@/layouts/Box'
import { breakpoints } from '@/layouts/tokens/breakpoints.stylex'
import { fontSizes } from '@/layouts/tokens/fontSizes.stylex'

const styles = stylex.create({
	atopContainer: {
		cursor: 'pointer',
		display: 'inline-grid',
		minWidth: 0,
		placeItems: 'center',
	},
	atopContent: {
		gridColumnStart: '1',
		gridRowStart: '1',
	},
	button: {
		display: {
			default: 'none',
			[breakpoints.md]: 'block',
		},
		flexShrink: 0,
	},
	icon: {
		fontSize: fontSizes[3],
	},
	image: {
		height: 'auto',
		maxHeight: '80vh',
		maxWidth: {
			default: '100%',
			[breakpoints.md]: 'min(70vw, 40ch)',
		},
		objectFit: 'contain',
	},
	invisible: {
		opacity: 0,
	},
	row: {
		width: '100%',
	},
})

function imageClassName() {
	const { className } = stylex.props(styles.image)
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
	const swipeHandlers = useRegisterSwipe({ onSwipeX: (d) => move(-d) })
	if (images.length === 0) return null
	const image = images[index]
	if (!image) throw new Error('No image')

	const many = images.length > 1
	return (
		<Col align='center' gap='2' py='4'>
			<Row align='center' gap='4' justify='center' style={styles.row}>
				{many && (
					<Button
						aria-label='Previous image'
						onClick={() => move(-1)}
						{...stylex.props(styles.button)}
					>
						<FaChevronLeft style={{ color: 'white' }} />
					</Button>
				)}
				<Button
					aria-label='Next image'
					nativeButton={false}
					onClick={() => move(1)}
					render={<div />}
					{...swipeHandlers}
					{...stylex.props(styles.atopContainer)}
				>
					{images.map((image, i) => (
						<div
							key={image.src}
							{...stylex.props(
								styles.atopContent,
								i !== index && styles.invisible,
							)}
						>
							<ImageWithPlaceHolder
								image={image}
								imgClassName={imageClassName()}
							/>
						</div>
					))}
				</Button>
				{many && (
					<Button
						aria-label='Next image'
						onClick={() => move(1)}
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
							onClick={() => setIndex(i)}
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
