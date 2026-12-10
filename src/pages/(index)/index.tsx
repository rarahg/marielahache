import { PageTemplate } from '@/components/PageTemplate'

export default async function HomePage() {
	return <PageTemplate slug='' />
}

export async function getConfig() {
	return {
		render: 'static',
	} as const
}
