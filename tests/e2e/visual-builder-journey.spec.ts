import { test, expect } from '@playwright/test'

test.describe('Visual AI Builder E2E Learning Journey (Milestone 4)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/home')
    await page.waitForSelector('html[data-hydrated="true"]')
    // Expand sidebar (collapsed by default) and navigate to Visual AI Builder
    await page.getByRole('button', { name: /Expand navigation sidebar/i }).click()
    await page
      .getByRole('link', { name: /Visual AI Builder/i })
      .first()
      .click()
    await expect(
      page.getByRole('heading', { name: 'Visual AI Builder', exact: true })
    ).toBeVisible()
  })

  test('constructs, validates, executes and inspects full visual AI workflow', async ({ page }) => {
    const consoleErrors: string[] = []
    page.on('pageerror', (err) => consoleErrors.push(err.message))

    // Step 1: Verify Beginner Orientation Banner, Progressive Disclosure, and Blockly workspace
    await expect(page.getByText('How to Use the Visual AI Builder')).toBeVisible()
    await expect(
      page.getByRole('button', { name: /Need a refresher\? Learn how layers & training work/i })
    ).toBeVisible()
    await expect(page.getByText('Core Pipeline Settings (Editable in Blocks Below)')).toBeVisible()

    // Expand progressive disclosure Advanced Settings and verify advanced controls exist
    const advSummary = page.getByText(/Advanced Settings \(Seed, Weight Initialisation/i)
    await advSummary.click()
    await expect(page.getByLabel('Random Seed')).toBeVisible()
    await expect(page.getByLabel('Weight Initialisation')).toBeVisible()
    await expect(page.getByLabel('Loss Function')).toBeVisible()

    await expect(page.getByText('Visual Pipeline Workspace')).toBeVisible()
    await expect(page.getByLabel('Visual AI programming block workspace')).toBeVisible()

    // Step 2: Verify Starter XOR workflow is loaded and verified
    await expect(page.getByText('Valid Machine Learning Workflow')).toBeVisible()
    await expect(page.getByText('Ready to Train')).toBeVisible()

    // Step 3: Verify execution controls
    const runBtn = page.getByRole('button', { name: /Run Pipeline/i })
    const starterBtn = page.getByRole('button', { name: /Load Starter XOR/i })
    await expect(runBtn).toBeVisible()
    await expect(runBtn).toBeEnabled()
    await expect(starterBtn).toBeVisible()

    // Step 4: Execute the workflow
    await runBtn.click()

    // Wait for execution to finish
    await expect(page.getByText('Workflow Execution Complete')).toBeVisible({ timeout: 15000 })

    // Step 5: Verify Summary tab KPIs
    await expect(page.getByText('Final Training Loss')).toBeVisible()
    await expect(page.getByText('Train Accuracy')).toBeVisible()
    await expect(page.getByText('Validation Accuracy')).toBeVisible()
    await expect(page.getByText('Test Evaluation')).toBeVisible()
    await expect(page.getByText('Dataset Configuration')).toBeVisible()
    await expect(page.getByText('Optimization Parameters')).toBeVisible()

    // Step 6: Inspect Decision Boundary Tab
    const boundaryTab = page.getByRole('button', { name: /Decision Boundary/i })
    await boundaryTab.click()
    await expect(page.getByText('2D Decision Boundary Field')).toBeVisible()
    await expect(
      page.locator('svg[aria-label="Trained Neural Network Decision Boundary Canvas"]')
    ).toBeVisible()
    await expect(page.getByText('Class 0 (Blue)')).toBeVisible()
    await expect(page.getByText('Class 1 (Amber)')).toBeVisible()

    // Step 7: Inspect Learning Curves Tab
    const curvesTab = page.getByRole('button', { name: /Learning Curves/i })
    await curvesTab.click()
    await expect(page.getByText(/Loss Curves \(Objective Minimisation\)/i)).toBeVisible()
    await expect(page.getByText(/Accuracy Curves \(% Correct Classification\)/i)).toBeVisible()

    // Step 8: Inspect Predictions Tab
    const predictionsTab = page.getByRole('button', { name: /Predictions/i })
    await predictionsTab.click()
    await expect(page.getByText('Test Set Predictions')).toBeVisible()
    await expect(page.getByText('Point (x₁, x₂)')).toBeVisible()
    await expect(page.getByText('Predicted P(y=1)')).toBeVisible()

    // Step 9: Inspect Network Architecture Tab
    const archTab = page.getByRole('button', { name: /Network Architecture/i })
    await archTab.click()
    await expect(page.getByText('Trained Layer Parameters')).toBeVisible()
    await expect(page.getByText(/Layer 0: input/i)).toBeVisible()

    // Step 10: Switch back to Summary / Decision Boundary and capture screenshot
    await boundaryTab.click()

    await page.screenshot({
      path: 'docs/screenshots/visual-ai-builder.png',
      fullPage: true,
    })

    // Step 11: Assert zero uncaught JavaScript console errors
    expect(consoleErrors).toHaveLength(0)
  })
})
