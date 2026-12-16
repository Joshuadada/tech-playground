import { test, expect } from '@playwright/test'

test.describe('Neural Network Training E2E Journey (Guided Module 3)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
    await page.waitForSelector('html[data-hydrated="true"]')
    // Open Module 3 Try It tab containing the live backpropagation & gradient descent lab
    await page
      .getByRole('button', { name: /^Learn/i })
      .first()
      .click()
    await page.getByRole('button', { name: 'AI & ML', exact: true }).first().click()
    await page
      .getByRole('button', { name: /How Networks Learn/i })
      .first()
      .click()
    await page.getByRole('tab', { name: /2\. Try It/i }).click()
    await expect(page.getByRole('heading', { name: /How a Network Learns/i })).toBeVisible()
  })

  test('completes full neural network training and inspection journey without errors', async ({
    page,
  }) => {
    const consoleErrors: string[] = []
    page.on('pageerror', (err) => consoleErrors.push(err.message))

    // Verify configuration controls and Epoch 0 KPIs
    const tryItPanel = page.getByRole('tabpanel', { name: /2\. Try It/i })
    await expect(tryItPanel.getByText('Network & Training Configuration')).toBeVisible()
    await expect(tryItPanel.getByLabel('Architecture Preset')).toBeVisible()
    await expect(tryItPanel.getByText(/Epoch 0/i).first()).toBeVisible()
    await expect(tryItPanel.getByText(/Training Loss \(BCE\)/i)).toBeVisible()
    await expect(tryItPanel.getByText(/Validation Loss \(BCE\)/i)).toBeVisible()

    // Step 1 Epoch
    await page.getByRole('button', { name: /Step 1 Epoch/i }).click()
    await expect(page.getByText(/Epoch 1/i).first()).toBeVisible()

    // Start live training until at least epoch 15
    await page.getByRole('button', { name: /Start Training/i }).click()
    await page.waitForFunction(
      () => {
        const el = document.querySelector('body')
        if (!el) return false
        const match = el.innerText.match(/Epoch (\d+)\s*\/\s*\d+/)
        return Boolean(match?.[1] && parseInt(match[1], 10) >= 15)
      },
      { timeout: 10000 }
    )

    // Pause training
    await page.getByRole('button', { name: /Pause Training/i }).click()
    await expect(page.getByText(/paused/i).first()).toBeVisible()

    // Inspect 2D Decision Boundary Canvas & Sample Prediction Inspector
    const decisionCanvas = page.locator(
      'svg[aria-label*="Trained Neural Network Decision Boundary Canvas"]'
    )
    await expect(decisionCanvas).toBeVisible()

    const sampleMarker = page.locator('svg circle[aria-label*="Training Sample"]').first()
    await sampleMarker.click({ force: true })

    const inspector = page.getByTestId('prediction-inspection-card')
    await expect(inspector).toBeVisible()
    await expect(inspector.getByText(/Sample Prediction Inspector/i)).toBeVisible()
    await expect(inspector.getByText(/Output Probability/i)).toBeVisible()

    // Open and close Parameter Evolution modal
    await page.getByRole('button', { name: /Inspect Parameters/i }).click()
    await expect(page.getByText(/Parameter Evolution & Gradient Updates/i)).toBeVisible()
    await expect(page.getByText(/Initial \(Epoch 0\)/i).first()).toBeVisible()
    await page.getByRole('button', { name: /Close Inspector/i }).click()
    await expect(page.getByText(/Parameter Evolution & Gradient Updates/i)).not.toBeVisible()

    await page.screenshot({
      path: 'docs/screenshots/neural-training-lab.png',
      fullPage: true,
    })

    expect(consoleErrors).toHaveLength(0)
  })
})
