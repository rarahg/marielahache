import * as stylex from '@stylexjs/stylex'

import { Carousel } from '@/components/Carousel'
import { getArticles } from '@/data/queries/articles'
import { Col } from '@/layouts/Box'
import { H2 } from '@/layouts/elements/Heading'
import { MD } from '@/layouts/elements/MD'
import { breakpoints } from '@/layouts/tokens/breakpoints.stylex'
import { spaces } from '@/layouts/tokens/spaces.stylex'

function Article({
	contents,
	images,
	title,
}: {
	contents: string
	images: string[]
	title: string
}) {
	return (
		<div>
			<H2>{title}</H2>
			<Carousel alt={title} images={images} />
			<MD>{contents}</MD>
		</div>
	)
}

const styles = stylex.create({
	readable: {
		gap: {
			default: spaces[6],
			[breakpoints.md]: spaces[7],
		},
	},
})

export async function Articles() {
	const data = await getArticles()
	return (
		<Col maxW='readable' textAlign='center' style={styles.readable}>
			{data.map((content) => (
				<Article {...content} key={content.title} />
			))}
		</Col>
	)
}
