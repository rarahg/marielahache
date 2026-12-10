import { PageTemplate } from '@/components/pageTemplate'

export default async function HomePage() {
	return <PageTemplate slug='' />
}

export async function getConfig() {
	return {
		render: 'static',
	} as const
}
