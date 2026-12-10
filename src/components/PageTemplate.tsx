import * as stylex from '@stylexjs/stylex'

import { Articles } from '@/components/Articles'
import { Carousel } from '@/components/Carousel'
import { PageMeta } from '@/components/PageMeta'
import { getPage } from '@/data/queries/pages'
import { site } from '@/data/queries/site'
import { Col } from '@/layouts/Box'
import { H1 } from '@/layouts/elements/Heading'
import { MD } from '@/layouts/elements/MD'
import { breakpoints } from '@/layouts/tokens/breakpoints.stylex'

const styles = stylex.create({
	readable: {
		paddingTop: {
			default: '3em',
			[breakpoints.md]: '10em',
		},
	},
})

const { blog } = site

export async function PageTemplate({ slug }: { slug: string }) {
	const { contents, images, title } = await getPage(slug)
	return (
		<Col maxW='readable' style={styles.readable}>
			{slug && <PageMeta title={title} />}
			<H1>{title}</H1>
			<Carousel key={slug} alt={title} images={images} />
			<MD>{contents}</MD>
			{slug === blog && <Articles />}
		</Col>
	)
}
