import { test, expect } from '@playwright/test'

test.describe('Tech Playground Multi-Domain E2E Learner Journey', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/home')
    await page.waitForSelector('html[data-hydrated="true"]')
  })

  test('navigates across Home, Explore, Programming Lesson, Data & SQL Lab, Cybersecurity Lab, Visual AI Builder, Projects, and My Progress', async ({
    page,
  }) => {
    test.setTimeout(45000)
    const consoleErrors: string[] = []
    page.on('pageerror', (err) => consoleErrors.push(err.message))

    // 1. Verify Tech Playground homepage
    await expect(page).toHaveTitle(/Tech Playground/)
    await expect(page.getByRole('heading', { name: 'Your next discovery starts here.' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Explore Technology Worlds' })).toBeVisible()
    await expect(page.getByRole('button', { name: /Hear Pip/i })).toBeVisible()
    await page.screenshot({ path: 'docs/screenshots/tech-playground/01-home.png', fullPage: true })

    // 2. Open and complete skippable Quick Tour
    await page.getByRole('button', { name: /Take Quick Tour/i }).click()
    await expect(page.getByRole('dialog')).toBeVisible()
    await page.getByRole('button', { name: 'Next', exact: true }).click()
    await page.getByRole('button', { name: 'Next', exact: true }).click()
    await page.getByRole('button', { name: 'Next', exact: true }).click()
    await page
      .getByRole('dialog')
      .getByRole('button', { name: /Start Programming/i })
      .click()

    // 3. Complete Programming Lesson 1 via 5-Scene Player (Hook -> Visual Discovery -> Experiment -> Quick Check)
    await expect(
      page.getByRole('heading', { name: /What Is Programming\? Algorithms/i })
    ).toBeVisible()
    await expect(page.getByText(/Scene 1 of 5/i)).toBeVisible()
    await expect(page.getByRole('button', { name: /Listen to BYTE/i })).toBeVisible()
    await page.getByRole('button', { name: /Transcript/i }).click()
    await expect(page.getByText(/Full Scene Transcript \(BYTE\)/i)).toBeVisible()

    await page.getByRole('button', { name: /See How It Works/i }).click()
    await expect(page.getByText(/Scene 2 of 5/i)).toBeVisible()

    await page.getByRole('button', { name: /Continue to Experiment/i }).click()
    await expect(page.getByText(/Scene 3 of 5/i)).toBeVisible()
    await page.getByRole('button', { name: /Run All/i }).click()
    await expect(page.getByText(/Program Finished/i)).toBeVisible()

    await page.getByRole('button', { name: /Continue to Quick Check/i }).click()
    await expect(page.getByText(/Scene 4 of 5/i)).toBeVisible()
    await page
      .getByText(/Computers execute instructions in sequence/i)
      .click()
    await page
      .getByText(/A clear, step-by-step set of instructions to solve a problem/i)
      .click()
    await page.getByRole('button', { name: /Check Quick Check answers/i }).click()
    await expect(page.getByText(/Score: 2 \/ 2/i)).toBeVisible()

    // 3b. Verify non-blocking Achievement Celebration banner triggers on genuine mission completion
    const celebrationBanner = page.getByRole('region', {
      name: /Achievement unlocked: Logic Architect/i,
    })
    await expect(celebrationBanner).toBeVisible()
    await celebrationBanner.getByRole('button', { name: /Keep Exploring/i }).click()
    await expect(celebrationBanner).toBeHidden()

    // 4. Expand sidebar (collapsed by default) and navigate across Explore, Labs, Projects, Progress
    await page.getByRole('button', { name: /Expand navigation sidebar/i }).click()
    await page.getByRole('link', { name: /Explore Worlds/i }).first().click()
    await expect(page.getByRole('heading', { name: 'Explore Learning Domains' })).toBeVisible()
    await page.screenshot({ path: 'docs/screenshots/tech-playground/02-explore.png', fullPage: true })

    // 4b. Programming Playground
    await page.getByRole('link', { name: /Programming Lab/i }).first().click()
    await expect(page.getByRole('heading', { name: 'Programming Playground' })).toBeVisible()
    await page.getByRole('button', { name: /Run All/i }).click()
    await page.screenshot({ path: 'docs/screenshots/tech-playground/03-programming-lab.png', fullPage: true })

    // 5. Data & SQL Playground
    await page.getByRole('link', { name: /Data & SQL Lab/i }).first().click()
    await expect(page.getByRole('heading', { name: 'Data & SQL Playground' })).toBeVisible()
    await page.getByRole('button', { name: /Top 3 Sunniest/i }).click()
    await expect(page.getByText(/Returned 3 rows/i)).toBeVisible()
    await page.screenshot({ path: 'docs/screenshots/tech-playground/04-data-sql-lab.png', fullPage: true })

    // 6. Cybersecurity Lab
    await page.getByRole('link', { name: /Cyber Safety Lab/i }).first().click()
    await expect(
      page.getByRole('heading', { name: 'Cybersecurity & Digital Safety Lab' })
    ).toBeVisible()
    await page.getByRole('button', { name: /2\. Phishing Detective/i }).click()
    await page.getByRole('button', { name: /Flag as Phishing/i }).click()
    await expect(page.getByText(/Spot on!/i)).toBeVisible()
    await page.screenshot({ path: 'docs/screenshots/tech-playground/05-cyber-lab.png', fullPage: true })

    // 7. Preserved Visual AI Builder
    await page.getByRole('link', { name: /Visual AI Builder/i }).first().click()
    await expect(
      page.getByRole('heading', { name: 'Visual AI Builder', exact: true })
    ).toBeVisible()

    // 8. Projects Hub & Progress
    await page.getByRole('link', { name: /My Projects/i }).first().click()
    await expect(page.getByRole('heading', { name: 'Guided Practical Projects' })).toBeVisible()
    await page.screenshot({ path: 'docs/screenshots/tech-playground/06-projects.png', fullPage: true })

    await page.getByRole('link', { name: /My Progress/i }).first().click()
    await expect(page).toHaveURL(/\/dashboard\/progress/)
    await expect(page.getByRole('heading', { name: 'My Progress' })).toBeVisible()
    await expect(page.getByText(/1 of 18 guided lessons completed/i)).toBeVisible()

    expect(consoleErrors).toHaveLength(0)
  })

  test('supports direct SvelteKit deep links, /api/health endpoint, and 404 handling for unknown routes', async ({
    page,
    request,
  }) => {
    // 1. Server API health endpoint
    const healthRes = await request.get('/api/health')
    expect(healthRes.status()).toBe(200)
    const healthBody = await healthRes.json()
    expect(healthBody.status).toBe('ok')
    expect(healthBody.capabilities.activeDomains).toBe(4)

    // 2. Direct deep link to a lesson URL
    await page.goto('/learn/programming/programming-foundations/variables-and-types')
    await expect(
      page.getByRole('heading', { name: /Variables, Data Types & Live Memory/i })
    ).toBeVisible()

    // 3. Direct deep link to a project detail URL
    await page.goto('/projects/solve-xor-puzzle')
    await expect(
      page.getByRole('heading', { name: /Solve the Non-Linear XOR Puzzle/i })
    ).toBeVisible()

    // 4. Unknown domain/lesson returns proper 404 error page
    const notFoundRes = await page.goto('/learn/non-existent-domain')
    expect(notFoundRes?.status()).toBe(404)
    await expect(page.getByRole('heading', { name: /We could not find that page/i })).toBeVisible()
  })

  test('verifies interactive homepage robot discovery and all 4 dedicated track introduction pages', async ({
    page,
  }) => {
    test.setTimeout(60000)
    const consoleErrors: string[] = []
    page.on('pageerror', (err) => consoleErrors.push(err.message))

    // 1. Homepage interactive discovery robot puzzle
    await expect(page.getByRole('heading', { name: /Can you guide Pip to the star\?/i })).toBeVisible()
    await page.getByRole('button', { name: 'Right', exact: true }).click()
    await page.getByRole('button', { name: 'Down', exact: true }).click()
    await page.getByRole('button', { name: /Run Program/i }).click()
    await expect(page.getByText(/Solved!/i)).toBeVisible({ timeout: 5000 })
    await expect(page.getByRole('button', { name: /Try Level 2/i })).toBeVisible()
    await page.screenshot({
      path: 'docs/screenshots/ux-adventure/01-homepage-adventure.png',
      fullPage: true,
    })

    // 2. Programming Track Intro
    await page.goto('/learn/programming')
    await page.waitForSelector('html[data-hydrated="true"]')
    await expect(page.getByRole('navigation', { name: 'Breadcrumb' })).toContainText(
      'Programming World'
    )
    await expect(page.getByText(/I'm Kofi, but everyone here calls me BYTE/i)).toBeVisible()
    await expect(
      page.getByRole('heading', { name: 'Programming & Software Development' })
    ).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Your Visual Mission Roadmap' })).toBeVisible()
    await page.screenshot({
      path: 'docs/screenshots/ux-adventure/02-track-programming.png',
      fullPage: true,
    })

    // 3. AI & ML Track Intro + First Activity
    await page.goto('/learn/artificial-intelligence')
    await page.waitForSelector('html[data-hydrated="true"]')
    await expect(page.getByRole('navigation', { name: 'Breadcrumb' })).toContainText(
      'AI & ML World'
    )
    await expect(page.getByText(/I'm Zainab, also known as AIDA/i)).toBeVisible()
    await expect(
      page.getByRole('heading', { name: 'Artificial Intelligence & Machine Learning' })
    ).toBeVisible()
    await page.getByRole('button', { name: /Blue Group \(Inner Ring\)/i }).click()
    await expect(page.getByText(/Spot on!/i)).toBeVisible()
    await page.screenshot({
      path: 'docs/screenshots/ux-adventure/03-track-ai-ml.png',
      fullPage: true,
    })

    // 4. Data Science Track Intro + First Activity
    await page.goto('/learn/data-science')
    await page.waitForSelector('html[data-hydrated="true"]')
    await expect(page.getByRole('navigation', { name: 'Breadcrumb' })).toContainText(
      'Data Science World'
    )
    await expect(page.getByText(/I'm Amara, better known as PIXEL/i)).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Data & Data Science' })).toBeVisible()
    await page.getByRole('button', { name: /Cairo/i }).click()
    await expect(page.getByText(/Exactly right! Cairo leads/i)).toBeVisible()
    await page.screenshot({
      path: 'docs/screenshots/ux-adventure/04-track-data-science.png',
      fullPage: true,
    })

    // 5. Cybersecurity Track Intro + First Activity
    await page.goto('/learn/cybersecurity')
    await page.waitForSelector('html[data-hydrated="true"]')
    await expect(page.getByRole('navigation', { name: 'Breadcrumb' })).toContainText(
      'Cybersecurity World'
    )
    await expect(page.getByText(/I'm Tobi, codename SHIELD/i)).toBeVisible()
    await expect(
      page.getByRole('heading', { name: 'Cybersecurity & Digital Safety' })
    ).toBeVisible()
    await page.getByRole('button', { name: /Message A/i }).click()
    await expect(page.getByText(/Great catch!/i)).toBeVisible()
    await page.screenshot({
      path: 'docs/screenshots/ux-adventure/05-track-cybersecurity.png',
      fullPage: true,
    })

    // 6. Representative Lesson Screenshot
    await page.goto('/learn/programming/programming-foundations/variables-and-types')
    await page.waitForSelector('html[data-hydrated="true"]')
    await page.screenshot({
      path: 'docs/screenshots/ux-adventure/06-lesson-variables.png',
      fullPage: true,
    })

    // 7. Tech Playground Passport, Avatar Customiser, Skill Trees & Boss Challenge
    await page.goto('/dashboard/passport')
    await page.waitForSelector('html[data-hydrated="true"]')
    await expect(
      page.getByRole('heading', { name: 'Tech Playground Passport & Avatar' })
    ).toBeVisible()
    await page.getByLabel('Explorer Display Name').fill('Ada Explorer')
    await page.getByRole('button', { name: 'Braids' }).click()
    await page
      .getByText(/It resets to 0 every week, so `saved` ends at ₦1500/i)
      .click()
    await expect(page.getByText(/Boss defeated!/i)).toBeVisible()
    await page.screenshot({
      path: 'docs/screenshots/ux-adventure/07-passport-avatar-gamification.png',
      fullPage: true,
      animations: 'disabled',
    })

    expect(consoleErrors).toHaveLength(0)
  })

  test('verifies dark futuristic collapsible sidebar, Laboratories accordion, persistence, and mobile drawer', async ({
    page,
  }) => {
    const sidebar = page.locator('aside[aria-label="Main"]')
    await expect(sidebar).toBeVisible()
    // Sidebar is collapsed by default
    await expect(sidebar).toHaveAttribute('data-collapsed', 'true')
    await page.screenshot({
      path: 'docs/screenshots/ux-adventure/08-sidebar-collapsed.png',
      fullPage: false,
    })

    // Expand desktop sidebar & verify persistence across reload
    await sidebar.getByRole('button', { name: /Expand navigation sidebar/i }).click()
    await expect(sidebar).toHaveAttribute('data-collapsed', 'false')

    // Verify 4 groups and active Home link
    await expect(sidebar.getByRole('link', { name: /^Home$/i })).toHaveAttribute(
      'aria-current',
      'page'
    )
    await expect(sidebar.getByRole('link', { name: /Explore Worlds/i })).toBeVisible()
    await expect(sidebar.getByRole('link', { name: /My Adventures/i })).toBeVisible()
    await expect(sidebar.getByRole('button', { name: /Laboratories/i })).toHaveAttribute(
      'aria-expanded',
      'true'
    )
    await expect(sidebar.getByRole('link', { name: /My Avatar/i })).toBeVisible()
    await expect(sidebar.getByRole('link', { name: /Achievements/i })).toBeVisible()

    // Collapse Laboratories accordion and re-open
    await sidebar.getByRole('button', { name: /Laboratories/i }).click()
    await expect(sidebar.getByRole('button', { name: /Laboratories/i })).toHaveAttribute(
      'aria-expanded',
      'false'
    )
    await sidebar.getByRole('button', { name: /Laboratories/i }).click()
    await expect(sidebar.getByRole('link', { name: /All Playgrounds/i })).toBeVisible()

    await page.reload()
    await page.waitForSelector('html[data-hydrated="true"]')
    await expect(sidebar).toHaveAttribute('data-collapsed', 'false')

    // Collapse back to default compact state
    await sidebar.getByRole('button', { name: /Collapse navigation sidebar/i }).click()
    await expect(sidebar).toHaveAttribute('data-collapsed', 'true')

    // Voice mute feedback check on Pip hero controls
    await page.getByRole('button', { name: /Mute voice narration/i }).click()
    await page.getByRole('button', { name: /Hear Pip greeting/i }).click()
    await expect(page.getByText(/Audio is muted/i)).toBeVisible()
    await page.getByRole('button', { name: /Unmute voice narration/i }).click()

    // Central Audio Settings popover check
    await page.getByRole('button', { name: /Audio & Voice Settings/i }).click()
    await expect(page.getByRole('dialog', { name: 'Audio preferences' })).toBeVisible()
    await page.keyboard.press('Escape')

    // Floating Pip Companion contextual help & minimise/restore
    await page.getByRole('button', { name: /Ask Pip companion for help/i }).click()
    const pipDialog = page.getByRole('dialog', { name: 'Pip learning companion' })
    await expect(pipDialog).toBeVisible()
    await pipDialog.getByRole('button', { name: /Give me a hint/i }).click()
    await expect(pipDialog.getByText(/Hint for Tech Playground/i)).toBeVisible()
    await pipDialog.getByRole('button', { name: /Minimise Pip companion/i }).click()
    await expect(page.getByRole('button', { name: /Restore Pip companion/i })).toBeVisible()
    await page.getByRole('button', { name: /Restore Pip companion/i }).click()

    // Tablet & Mobile viewport responsive checks (no horizontal overflow)
    await page.setViewportSize({ width: 768, height: 1024 })
    const tabletOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 2
    )
    expect(tabletOverflow).toBe(false)

    await page.setViewportSize({ width: 390, height: 844 })
    const mobileOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 2
    )
    expect(mobileOverflow).toBe(false)
    await expect(sidebar).toBeHidden()
    await page.getByRole('button', { name: /Open navigation menu/i }).click()
    const drawer = page.getByRole('dialog', { name: 'Mobile navigation' })
    await expect(drawer).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(drawer).toBeHidden()
  })

  test('verifies public landing page (/), interactive discovery without account, mobile nav, info routes, and Enter Playground CTA', async ({
    page,
  }) => {
    test.setTimeout(45000)
    const consoleErrors: string[] = []
    page.on('pageerror', (err) => consoleErrors.push(err.message))

    await page.goto('/')
    await page.waitForSelector('html[data-hydrated="true"]')

    // 1. Public landing page renders without AppShell sidebar
    await expect(
      page.getByRole('heading', { name: /Your World\.\s*Your Ideas\.\s*Your Future\./i })
    ).toBeVisible()
    await expect(page.locator('aside[aria-label="Main"]')).toHaveCount(0)
    await expect(page.getByRole('heading', { name: /Your Guide to the Techverse/i })).toBeVisible()
    await expect(
      page.getByRole('heading', { name: /One Playground\. A Universe of Possibilities/i })
    ).toBeVisible()
    await expect(page.getByRole('heading', { name: /The Techverse Is Waiting/i })).toBeVisible()

    // 2. Capture full-page desktop landing screenshot
    await page.screenshot({
      path: 'docs/screenshots/public-site/01-landing-desktop.png',
      fullPage: true,
    })

    // 3. Interactive Robot Grid works directly on public landing page
    await page.getByRole('button', { name: 'Right', exact: true }).click()
    await page.getByRole('button', { name: 'Down', exact: true }).click()
    await page.getByRole('button', { name: /Run Program/i }).click()
    await expect(page.getByText(/Solved!/i)).toBeVisible({ timeout: 5000 })

    // 4. Mobile responsiveness & mobile public navigation
    await page.setViewportSize({ width: 390, height: 844 })
    const mobileOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 2
    )
    expect(mobileOverflow).toBe(false)
    await page.screenshot({
      path: 'docs/screenshots/public-site/02-landing-mobile.png',
      fullPage: false,
    })
    await page.getByRole('button', { name: /Open navigation menu/i }).click()
    await expect(page.getByRole('navigation', { name: 'Mobile public navigation' })).toBeVisible()
    await page.keyboard.press('Escape')

    // 5. Public info routes (/about, /privacy, /terms)
    await page.setViewportSize({ width: 1280, height: 800 })
    for (const route of ['/about', '/privacy', '/terms']) {
      const res = await page.goto(route)
      expect(res?.status()).toBe(200)
    }

    // 6. Enter the Playground CTA opens the actual learning application (/home)
    await page.goto('/')
    await page.waitForSelector('html[data-hydrated="true"]')
    await page.getByRole('link', { name: /Enter the Playground/i }).first().click()
    await expect(page).toHaveURL(/\/home$/)
    await expect(page.locator('aside[aria-label="Main"]')).toBeVisible()

    expect(consoleErrors).toHaveLength(0)
  })
})
