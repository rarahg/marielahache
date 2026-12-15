import { QRView } from '@/components/QR'
import { site } from '@/data/queries/site'
import { Col } from '@/layouts/Box'

const { title } = site

export default async function QRPage() {
	return (
		<Col align='center' gap='7' justify='end' h='full' w='full'>
			<title>{'QR CODE - ' + title}</title>
			<div />
			<QRView href='/' name={title} />
		</Col>
	)
}

export async function getConfig() {
	return {
		render: 'static',
	} as const
}
