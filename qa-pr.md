# Pull request to review: the first Playwright checks

This is a pull request from Kwesi, a newer engineer on the team, who started automating the checkout. Review it as you would on a client project. The repository is not included; the changed files are below.

---

**Title:** Add Playwright tests for checkout

**Description:**

First automated tests for the checkout: a happy path, the totals, a promo code and the phone check. They run against the real site so we know it works for customers. I turned on 5 retries because the site is a bit slow, and I recorded video of every run. One test is skipped for now because it fails on Fridays. Tested on my laptop and they pass.

**Files changed:** `playwright.config.ts`, `tests/checkout.spec.ts`

---

## playwright.config.ts

```ts
import { defineConfig } from '@playwright/test'

export default defineConfig({
  timeout: 120000,
  retries: 5,
  workers: 1,
  fullyParallel: false,
  use: {
    baseURL: process.env.BASE_URL || 'https://shop.kerbwise.example',
    video: 'on',
    headless: false,
  },
})
```

## tests/checkout.spec.ts

```ts
import { test, expect } from '@playwright/test'

test.describe.serial('checkout', () => {
  test('happy path', async ({ page }) => {
    await page.goto('/shop-demo.html')
    await page.waitForTimeout(3000)
    await page.click('div.products > div:nth-child(4) > button')
    await page.click('div.products > div:nth-child(3) > button')
    await page.fill('#name', 'Alice Okafor')
    await page.fill('#phone', '07700900123')
    await page.click('#pay')
    await page.waitForTimeout(5000)
    expect(await page.textContent('body')).toContain('Thank you')
  })

  test('totals', async ({ page }) => {
    await page.goto('/shop-demo.html')
    const total = await page.locator('#summary tr:last-child td:last-child').innerText()
    expect(total).toBe('£141.95')
  })

  test('promo code', async ({ page }) => {
    await page.goto('/shop-demo.html')
    await page.fill('#promo', 'WELCOME10')
    await page.click('#apply')
    expect(true).toBe(true)
  })

  test.skip('phone check', async ({ page }) => {
    await page.goto('/shop-demo.html')
    await page.fill('#phone', '+447700900123')
    await page.click('#pay')
    await expect(page.locator('#error')).toHaveText('Enter a valid phone number.')
  })

  test('looks right', async ({ page }) => {
    page.on('dialog', (d) => d.accept())
    await page.goto('/shop-demo.html')
    await expect(page).toHaveScreenshot()
  })
})
```
