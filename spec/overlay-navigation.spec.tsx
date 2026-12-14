import { expect, test } from '@playwright/test'
import { buildBasePath } from '@prncss-xyz/react-utils'

import { holdRscResponses } from './holdRscResponses'

test.use({ viewport: { width: 400, height: 800 } })

test('overlay menu stays open until the destination page is ready', async ({
	page,
}) => {
	const root = buildBasePath(process.env)
	await page.goto(root)
	await page.waitForLoadState('networkidle')
	await page
		.getByRole('button', { name: 'Ouvrir le menu', exact: true })
		.click()
	const menu = page.getByRole('dialog')
	const contacts = menu.getByRole('link', { name: 'Contacts', exact: true })
	await expect(contacts).toBeVisible()
	const release = await holdRscResponses(page)
	await contacts.click()
	try {
		await expect(contacts).toHaveAttribute('aria-current', 'page')
		const started = performance.now()
		await expect
			.poll(
				async () => {
					expect(await contacts.isVisible()).toBe(true)
					return performance.now() - started
				},
				{ message: 'menu stays open while RSC is held', intervals: [50] },
			)
			.toBeGreaterThanOrEqual(200)
		await expect(page).toHaveURL(new RegExp(`${root}$`))
	} finally {
		release()
	}
	await expect(menu).toHaveCount(0)
	await expect(page).toHaveURL(new RegExp(`${root}contacts$`))
	await expect(
		page.getByRole('heading', { name: 'Contacts', exact: true }),
	).toBeVisible()
})

test('overlay menu stays closed during a later navigation from elsewhere', async ({
	page,
}) => {
	const root = buildBasePath(process.env)
	await page.goto(root)
	await page.waitForLoadState('networkidle')
	await page
		.getByRole('button', { name: 'Ouvrir le menu', exact: true })
		.click()
	const menu = page.getByRole('dialog')
	await menu.getByRole('link', { name: 'Contacts', exact: true }).click()
	await expect(menu).toHaveCount(0)
	await expect(page).toHaveURL(new RegExp(`${root}contacts$`))
	const release = await holdRscResponses(page)
	const later = page.locator('nav a[href$="/nouvelles"]')
	await later.dispatchEvent('click')
	try {
		await expect(later).toHaveAttribute('aria-current', 'page')
		const started = performance.now()
		await expect
			.poll(
				async () => {
					expect(await menu.count()).toBe(0)
					return performance.now() - started
				},
				{ message: 'menu stays closed while RSC is held', intervals: [50] },
			)
			.toBeGreaterThanOrEqual(200)
		await expect(page).toHaveURL(new RegExp(`${root}contacts$`))
		await expect(menu).toHaveCount(0)
	} finally {
		release()
	}
	await expect(page).toHaveURL(new RegExp(`${root}nouvelles$`))
	await expect(menu).toHaveCount(0)
})
