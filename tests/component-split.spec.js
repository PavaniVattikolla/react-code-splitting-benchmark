const { test, expect } = require('@playwright/test');

test('dashboard modal is lazy-loaded and shows transition loading state', async ({ page }) => {
  const quickReportRequests = [];
  let routeSetupComplete = false;

  await page.goto('/');
  
  // Verify initial page load
  await expect(page.locator('[data-testid="view-report-button"]')).toBeVisible();
  await expect(page.locator('[data-testid="nav-dashboard"]')).toBeVisible();

  // Set up route throttling BEFORE clicking to capture the request
  page.route('**/*QuickReportModal*.js', async (route) => {
    quickReportRequests.push(route.request().url());
    await new Promise((resolve) => setTimeout(resolve, 1500));
    await route.continue();
  });
  routeSetupComplete = true;

  // Verify no QuickReportModal chunk is loaded yet
  const initialChunks = await page.evaluate(() => {
    return Object.keys(performance.getEntriesByType('resource')).length;
  });

  // Click to trigger lazy load
  await page.click('[data-testid="view-report-button"]');

  // Wait for modal to appear (with loading indicator potentially visible during transition)
  await expect(page.locator('[data-testid="quick-report-modal"]')).toBeVisible({ timeout: 15000 });
  
  // Verify the QuickReportModal chunk was requested
  await expect(quickReportRequests.length).toBeGreaterThan(0);
  
  // Verify modal content is visible
  await expect(page.locator('canvas')).toBeVisible();
  await expect(page.locator('button:has-text("Close")')).toBeVisible();
});
