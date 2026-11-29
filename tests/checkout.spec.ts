import { expect, test, type Page } from '@playwright/test'

// Three checks to run before a release.
// 1. A normal order's confirmation total is the total the customer was shown.
// 2. Pressing Pay twice must store one order.
// 3. A declined payment must not be stored as paid.
// On this build, 1 passes. 2 and 3 fail. That is the point of them.

test.beforeEach(async ({ page }) => {
  await page.goto('/shop-demo.html')
  await page.evaluate(() => localStorage.clear())
  await page.reload()
})

async function add(page: Page, product: string) {
  await page
    .locator('.card', { hasText: product })
    .getByRole('button', { name: 'Add to cart' })
    .click()
}

test('complete order total matches the basket', async ({ page }) => {
  // Gift hamper £90 + Scented candle £25 + London delivery £20 = £135.00.
  // No promo, so the penny bug in T-107 is not in this basket.
  await add(page, 'Gift hamper')
  await add(page, 'Scented candle')

  const total = page.locator('#summary tr', { hasText: /^Total/ }).locator('td').last()
  await expect(total).toHaveText('£135.00')

  await page.locator('#name').fill('Priya Raman')
  await page.locator('#phone').fill('07700900123')
  await page.locator('#pay').click()

  await expect(page.locator('#confirm')).toContainText('Total: GBP 135.00')
  await expect(page.locator('#confirm')).toContainText('1 × Gift hamper')
  await expect(page.locator('#confirm')).toContainText('1 × Scented candle')

  const orders = await page.evaluate(() => JSON.parse(localStorage.getItem('orderList') || '[]'))
  expect(orders).toHaveLength(1)
  expect(orders[0].total).toBe(135)
  expect(orders[0].status).toBe('paid')
})

test('pressing Pay twice stores one order', async ({ page }) => {
  await add(page, 'Gift hamper')
  await add(page, 'Scented candle')
  await page.locator('#name').fill('Priya Raman')
  await page.locator('#phone').fill('07700900123')

  // Both presses happen while the basket is still on the page.
  // A phone double tap does this. The button stays enabled for about a second.
  await page.evaluate(() => {
    const pay = document.getElementById('pay')
    pay?.click()
    pay?.click()
  })

  const orders = await page.evaluate(() => JSON.parse(localStorage.getItem('orderList') || '[]'))
  expect(orders).toHaveLength(1)
  const numbers = orders.map((order: { no: number }) => order.no)
  expect(new Set(numbers).size).toBe(numbers.length)
})

test('a declined payment is not marked paid', async ({ page }) => {
  // On this demo, a mobile ending in 0 is the bank declining.
  // There is no other decline path.
  await add(page, 'Gift hamper')
  await page.locator('#name').fill('Jonah Adeyemi')
  await page.locator('#phone').fill('07700900450')
  await page.locator('#pay').click()

  const confirmation = await page.locator('#confirm').innerText()
  expect(confirmation.toLowerCase()).toContain('declined')
  expect(confirmation).not.toContain('status: paid')

  const orders = await page.evaluate(() => JSON.parse(localStorage.getItem('orderList') || '[]'))
  const paid = orders.filter((order: { status: string }) => order.status === 'paid')
  expect(paid).toHaveLength(0)
})
