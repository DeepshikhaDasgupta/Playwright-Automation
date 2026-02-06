const { test, expect } = require('@playwright/test');

test('Google search for Playwright project setup', async ({ page }) => {
  // Step 1: Navigate to Google
  await page.goto('https://www.google.com/');

  // Step 2: Accept cookies if prompted
  const acceptCookies = page.locator('button:has-text("Accept all")');
  try {
    if (await acceptCookies.isVisible({ timeout: 3000 })) {
      await acceptCookies.click();
    }
  } catch {}

  // Step 3: Type the search query in the search box
  const searchBox = page.locator('textarea[name="q"]');
  await searchBox.fill('how to set up different projects in playwright');
  await searchBox.press('Enter');

  // Step 4: Verify that search results appear
  await expect(page.locator('#search')).toBeVisible();

  // Optionally, check that results contain the word 'Playwright'
  await expect(page.locator('text=Playwright')).toBeVisible();
});
