import { Dialog } from '@base-ui/react/dialog'
import * as stylex from '@stylexjs/stylex'
import { useState } from 'react'
import { FaBars } from 'react-icons/fa'
import { IoClose } from 'react-icons/io5'

import { NavLink, useNavigationPending } from '@/components/NavLink'
import { Box, Col, Row } from '@/layouts/Box'
import { fontFamilies } from '@/layouts/tokens/fontFamilies.stylex'
import { fontSizes } from '@/layouts/tokens/fontSizes.stylex'

import type { Data } from './data'
import { colorStyles } from './styles'

const styles = stylex.create({
	close: {
		position: 'fixed',
		right: 0,
		top: 0,
	},
	full: {
		bottom: 0,
		left: 0,
		position: 'fixed',
		top: 0,
		width: '100vw',
	},
	h2: {
		fontFamily: fontFamilies.heading,
		fontSize: fontSizes[5],
		fontWeight: 'bold',
		textAlign: 'center',
	},
	nav: {
		opacity: 1,
		textAlign: 'center',
	},
})

export function NavOverlay({ data }: { data: Data }) {
	const [state, setState] = useState<'closed' | 'closing' | 'open'>('closed')
	const pending = useNavigationPending()
	if (state === 'closing' && !pending) setState('closed')
	const visible = state !== 'closed'
	function handleOpenChange(nextOpen: boolean) {
		setState(nextOpen ? 'open' : 'closed')
	}
	function closeAfterNavigation() {
		setState('closing')
	}
	return (
		<Dialog.Root onOpenChange={handleOpenChange} open={visible}>
			<Row
				as={Dialog.Trigger}
				aria-label='Ouvrir le menu'
				justify='end'
				p='4'
				h='full'
				w='full'
				style={colorStyles.direct}
			>
				<FaBars size={24} {...stylex.props(colorStyles.direct)} />
			</Row>
			<Dialog.Portal>
				<Dialog.Popup {...stylex.props(colorStyles.direct)}>
					<Dialog.Backdrop {...stylex.props(styles.full, colorStyles.direct)} />
					<Col justify='around' h='full' style={styles.full}>
						<Col gap='6' justify='center'>
							<Dialog.Title {...stylex.props(styles.h2)}>
								{data.title}
							</Dialog.Title>
							<Col>
								{data.entries.map((entry) => (
									<Box
										as={NavLink}
										key={entry.to}
										to={entry.to}
										onClick={closeAfterNavigation}
										p='4'
										style={[colorStyles.navLink, styles.nav]}
									>
										{entry.title}
									</Box>
								))}
							</Col>
						</Col>
					</Col>
					<Dialog.Close {...stylex.props(styles.close)}>
						<IoClose size={32} />
					</Dialog.Close>
				</Dialog.Popup>
			</Dialog.Portal>
		</Dialog.Root>
	)
}
