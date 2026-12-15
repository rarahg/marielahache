import { expect, test } from '@playwright/test'
import { buildBasePath } from '@prncss-xyz/react-utils'

for (const width of [400, 1000]) {
	for (const loaded of [false, true]) {
		test(`navigation stays above ${loaded ? 'loaded images' : 'placeholders'} at ${width}px`, async ({
			page,
		}) => {
			await page.setViewportSize({ width, height: 500 })
			const { promise: imagesHeld, resolve: releaseImages } =
				Promise.withResolvers<void>()
			if (!loaded) {
				await page.route('**/gen/**', async (route) => {
					await imagesHeld
					await route.continue()
				})
			}
			try {
				await page.goto(buildBasePath(process.env), {
					waitUntil: 'domcontentloaded',
				})
				const image = page.locator('img[srcset]').first()
				await expect(image).toHaveCSS('opacity', loaded ? '1' : '0')
				const visibleImage = loaded
					? image
					: image.locator('..').locator('img[aria-hidden="true"]')
				await expect(visibleImage).toHaveCSS('opacity', '1')
				const navigation =
					width < 650
						? page.getByRole('button', { name: 'Ouvrir le menu', exact: true })
						: page.getByRole('navigation')
				const navBounds = await navigation.boundingBox()
				expect(navBounds).not.toBeNull()
				const y = navBounds!.height * 0.75
				await visibleImage.evaluate((element, top) => {
					window.scrollTo(
						0,
						element.getBoundingClientRect().top + window.scrollY - top,
					)
				}, navBounds!.height / 2)
				const imageBounds = await visibleImage.boundingBox()
				expect(imageBounds).not.toBeNull()
				expect(imageBounds!.y).toBeLessThan(y)
				expect(imageBounds!.y + imageBounds!.height).toBeGreaterThan(y)
				const x = imageBounds!.x + imageBounds!.width / 2
				expect(
					await navigation.evaluate(
						(element, point) => {
							return element.contains(
								document.elementFromPoint(point.x, point.y),
							)
						},
						{ x, y },
					),
				).toBe(true)
				if (width < 650) {
					await navigation.click()
					const menu = page.getByRole('dialog')
					await expect(menu.getByRole('link').first()).toBeVisible()
					expect(
						await menu.evaluate(
							(element, point) => {
								return element.contains(
									document.elementFromPoint(point.x, point.y),
								)
							},
							{ x, y: Math.min(200, imageBounds!.y + imageBounds!.height / 2) },
						),
					).toBe(true)
				}
			} finally {
				releaseImages()
				await page.unrouteAll({ behavior: 'wait' })
			}
		})
	}
}
