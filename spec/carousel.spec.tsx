import { expect, type Locator, test } from '@playwright/test'
import { buildBasePath } from '@prncss-xyz/react-utils'

async function swipe(target: Locator, dx: number) {
	const page = target.page()
	const box = await target.boundingBox()
	expect(box).not.toBeNull()
	const x = box!.x + box!.width / 2
	const y = box!.y + box!.height / 2
	await page.mouse.move(x, y)
	await page.mouse.down()
	await page.mouse.move(x + dx / 2, y, { steps: 5 })
	await page.mouse.move(x + dx, y, { steps: 5 })
	await page.mouse.up()
}

test('swiping on the carousel image changes the current image', async ({
	page,
}) => {
	await page.goto(buildBasePath(process.env))
	await page.waitForLoadState('networkidle')
	const first = page.getByRole('button', { name: 'Image 1', exact: true })
	const second = page.getByRole('button', { name: 'Image 2', exact: true })
	const images = page.locator('img[srcset]')
	await expect(first).toHaveAttribute('aria-pressed', 'true')
	await swipe(images.nth(0), -250)
	await expect(second).toHaveAttribute('aria-pressed', 'true')
	await swipe(images.nth(1), 250)
	await expect(first).toHaveAttribute('aria-pressed', 'true')
})
