import { expect, type Locator, test } from '@playwright/test'
import { buildBasePath } from '@prncss-xyz/react-utils'

async function swipe(target: Locator, dx: number) {
	const box = await target.boundingBox()
	expect(box).not.toBeNull()
	const x = box!.x + box!.width / 2
	const y = box!.y + box!.height / 2
	await target.evaluate(
		(el, { x, y, dx }) => {
			function fire(type: string, clientX: number) {
				const touch = new Touch({
					identifier: 0,
					target: el,
					clientX,
					clientY: y,
				})
				const ended = type === 'touchend'
				el.dispatchEvent(
					new TouchEvent(type, {
						bubbles: true,
						touches: ended ? [] : [touch],
						targetTouches: ended ? [] : [touch],
						changedTouches: [touch],
					}),
				)
			}
			fire('touchstart', x)
			fire('touchend', x + dx)
		},
		{ x, y, dx },
	)
}

test('swiping on the carousel image changes the current image', async ({
	page,
}) => {
	await page.goto(buildBasePath(process.env))
	await page.waitForLoadState('networkidle')
	const first = page.getByRole('button', { name: 'Image 1', exact: true })
	const second = page.getByRole('button', { name: 'Image 2', exact: true })
	const image = page.locator('img[srcset]').first()
	await expect(first).toHaveAttribute('aria-pressed', 'true')
	await swipe(image, -100)
	await expect(second).toHaveAttribute('aria-pressed', 'true')
	await swipe(image, 100)
	await expect(first).toHaveAttribute('aria-pressed', 'true')
})
