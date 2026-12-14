import type { Page } from '@playwright/test'

export async function holdRscResponses(page: Page) {
	const { promise, resolve } = Promise.withResolvers<void>()
	await page.route('**/RSC/**', async (route) => {
		await promise
		await route.continue()
	})
	return resolve
}
