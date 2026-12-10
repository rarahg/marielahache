import * as stylex from '@stylexjs/stylex'

import { NavLink } from '@/components/NavLink'
import { Box, Col, Row } from '@/layouts/Box'

import type { Data } from './data'
import { colorStyles } from './styles'

const styles = stylex.create({
	bar: {
		padding: '1em',
	},
})

export function NavBar({ data }: { data: Data }) {
	return (
		<Col as='nav' align='center' style={styles.bar}>
			<Row gap={3}>
				{data.entries.map((entry) => (
					<Box
						as={NavLink}
						key={entry.to}
						to={entry.to}
						p={4}
						style={colorStyles.navLink}
					>
						{entry.title}
					</Box>
				))}
			</Row>
		</Col>
	)
}
