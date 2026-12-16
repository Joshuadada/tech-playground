import { test, expect } from '@playwright/test'

test.describe('Dataset Explorer E2E Journey (Guided Module 2)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
    await page.waitForSelector('html[data-hydrated="true"]')
    // Open Module 2 Try It tab containing the interactive dataset explorer
    await page
      .getByRole('button', { name: /^Learn/i })
      .first()
      .click()
    await page.getByRole('button', { name: 'AI & ML', exact: true }).first().click()
    await page
      .getByRole('button', { name: /Data & Splitting/i })
      .first()
      .click()
    await page.getByRole('tab', { name: /2\. Try It/i }).click()
    await expect(page.getByRole('heading', { name: /Data, Patterns & Splitting/i })).toBeVisible()
  })

  test('completes full interactive dataset exploration journey without errors', async ({
    page,
  }) => {
    const consoleErrors: string[] = []
    page.on('pageerror', (err) => consoleErrors.push(err.message))

    // Select the XOR dataset
    const xorCard = page.getByRole('button', { name: /XOR \(Exclusive OR\)/i }).first()
    await expect(xorCard).toBeVisible()
    await xorCard.click()

    // Inspect its scatter plot
    const scatterPlot = page.getByRole('img', { name: /Interactive 2D Dataset Scatter Plot/i })
    await expect(scatterPlot).toBeVisible()
    await expect(page.getByText('200 Points Displayed')).toBeVisible()

    // Select a data point and inspect features & label
    const firstPoint = page.locator('circle[aria-label*="Sample"]').first()
    await firstPoint.click({ force: true })
    await expect(page.getByText('Sample Inspector')).toBeVisible()
    await expect(page.getByText(/Target Classification Label/i)).toBeVisible()

    // Change sample count slider
    const slider = page.getByLabel('Sample count slider')
    await slider.fill('300')
    await expect(page.getByText('300 Points Displayed')).toBeVisible()

    // Regenerate dataset with a new seed
    await page.getByRole('button', { name: /Shuffle/i }).click()

    // Change dataset split ratios using preset
    await page.getByRole('button', { name: /Balanced \(60 \/ 20 \/ 20\)/i }).click()
    await expect(page.getByText('Train (60%)')).toBeVisible()
    await expect(page.getByText('Validation (20%)')).toBeVisible()
    await expect(page.getByText('Test (20%)')).toBeVisible()

    // Switch to Concentric Circles
    await page
      .getByRole('button', { name: /Concentric Circles/i })
      .first()
      .click()
    await expect(page.getByText(/Inner Core/i).first()).toBeVisible()
    await expect(page.getByText(/Outer Ring/i).first()).toBeVisible()

    await page.screenshot({
      path: 'docs/screenshots/data-training-lab.png',
      fullPage: true,
    })

    // Complete Module 2 Quick Check
    await page.getByRole('tab', { name: /3\. Quick Check/i }).click()
    const quickCheckPanel = page.getByRole('tabpanel', { name: /3\. Quick Check/i })
    await quickCheckPanel
      .getByText(/To honestly measure how well the model performs on brand-new examples/i)
      .click()
    await quickCheckPanel.getByText('Linearly Separable', { exact: true }).click()
    await quickCheckPanel.getByRole('button', { name: /Check Quick Check answers/i }).click()
    await expect(quickCheckPanel.getByText(/Score: 2 \/ 2/i)).toBeVisible()

    expect(consoleErrors).toHaveLength(0)
  })
})
