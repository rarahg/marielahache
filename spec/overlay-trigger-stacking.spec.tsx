import { expect, test } from '@playwright/test'
import { buildBasePath } from '@prncss-xyz/react-utils'

test.use({ viewport: { width: 400, height: 500 } })

test('overlay menu trigger stays above scrolled content', async ({ page }) => {
	await page.goto(buildBasePath(process.env))
	await page.waitForLoadState('networkidle')
	await page.evaluate(() => window.scrollTo(0, 220))
	const trigger = page.getByRole('button', {
		name: 'Ouvrir le menu',
		exact: true,
	})
	const topmostIsTrigger = await trigger.evaluate((element) => {
		const icon = element.querySelector('svg')!.getBoundingClientRect()
		return element.contains(
			document.elementFromPoint(
				icon.x + icon.width / 2,
				icon.y + icon.height / 2,
			),
		)
	})
	expect(topmostIsTrigger).toBe(true)
})
