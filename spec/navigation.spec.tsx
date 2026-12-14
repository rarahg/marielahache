import { expect, test } from '@playwright/test'
import { buildBasePath } from '@prncss-xyz/react-utils'

import { holdRscResponses } from './holdRscResponses'

test('navigation highlights the destination before its page loads', async ({
	page,
}) => {
	const root = buildBasePath(process.env)
	await page.goto(root)
	await page.waitForLoadState('networkidle')
	const nav = page.getByRole('navigation')
	const home = nav.getByRole('link', { name: 'Accueil', exact: true })
	const contacts = nav.getByRole('link', { name: 'Contacts', exact: true })
	await expect(home).toHaveAttribute('aria-current', 'page')
	const release = await holdRscResponses(page)
	await contacts.click()
	try {
		await expect(contacts).toHaveAttribute('aria-current', 'page')
		await expect(home).not.toHaveAttribute('aria-current')
		await expect(
			page.getByRole('heading', { name: 'Accueil', exact: true }),
		).toBeVisible()
	} finally {
		release()
	}
	await expect(page).toHaveURL(new RegExp(`${root}contacts$`))
	await expect(
		page.getByRole('heading', { name: 'Contacts', exact: true }),
	).toBeVisible()
	await page.goBack()
	await expect(home).toHaveAttribute('aria-current', 'page')
	await expect(page).toHaveURL(new RegExp(`${root}$`))
	await expect(
		page.getByRole('heading', { name: 'Accueil', exact: true }),
	).toBeVisible()
})
