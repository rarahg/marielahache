import { expect, test } from '@playwright/test'
import { buildBasePath, noop } from '@prncss-xyz/react-utils'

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
	let release: () => void = noop
	const responseGate = new Promise<void>((resolve) => {
		release = resolve
	})
	await page.route('**/RSC/**', async (route) => {
		await responseGate
		await route.continue()
	})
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
