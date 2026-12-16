import { test, expect } from '@playwright/test'

test.describe('Neural Network Explorer E2E Experience (Guided Modules 1 & 4)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
    await page.waitForSelector('html[data-hydrated="true"]')
    // Open Module 1 Try It tab containing the interactive single-neuron simulator
    await page
      .getByRole('button', { name: /^Learn/i })
      .first()
      .click()
    await page.getByRole('button', { name: 'AI & ML', exact: true }).first().click()
    await page
      .getByRole('button', { name: /How Neurons Think/i })
      .first()
      .click()
    await page.getByRole('tab', { name: /2\. Try It/i }).click()
    await expect(page.getByRole('heading', { name: /How Artificial Neurons Think/i })).toBeVisible()
  })

  test('renders interactive SVG diagram with neurons and legend', async ({ page }) => {
    const svg = page.getByRole('img', { name: /Interactive Neural Network/i })
    await expect(svg).toBeVisible()

    await expect(page.getByText('Positive Weight (+)')).toBeVisible()
    await expect(page.getByText('Negative Weight (-)')).toBeVisible()
    await expect(page.getByText('x1').first()).toBeVisible()
    await expect(page.getByText('x2').first()).toBeVisible()
  })

  test('runs forward propagation step-by-step and displays math calculations', async ({ page }) => {
    const stepButton = page.getByRole('button', { name: /Step forward/i })
    await stepButton.click()

    await expect(page.getByText(/Weighted Sum: z = Σ\(w · x\) \+ b/i)).toBeVisible()
    await expect(page.getByText(/Activation Function: a =/i)).toBeVisible()
  })

  test('explores multi-layer hidden activations in Module 4', async ({ page }) => {
    await page
      .getByRole('button', { name: /Multi-Layer Networks/i })
      .first()
      .click()
    await page.getByRole('tab', { name: /2\. Try It/i }).click()

    await expect(
      page.getByRole('heading', { name: /Straight Line vs\. Curved Multi-Layer Boundary/i })
    ).toBeVisible()
    await expect(page.getByRole('button', { name: /Add Hidden Layer/i })).toBeVisible()
  })

  test('captures screenshot and verifies no uncaught errors occur', async ({ page }) => {
    const errors: string[] = []
    page.on('pageerror', (err) => errors.push(err.message))

    await expect(page.getByRole('img', { name: /Interactive Neural Network/i })).toBeVisible()
    await page.getByRole('button', { name: /Step forward/i }).click()

    await page.screenshot({ path: 'docs/screenshots/neural-network-explorer.png', fullPage: true })
    expect(errors).toHaveLength(0)
  })
})
