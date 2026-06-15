import { test, expect } from '@playwright/test';

test.describe('EPAM Services - Client Work', () => {
  test('Navigate from homepage to Client Work and verify heading', async ({ page }) => {
    // Step 1: Navigate to homepage
    await page.goto('https://www.epam.com/');
    // Assert we are on the homepage URL
    await expect(page).toHaveURL('https://www.epam.com/');

    // Step 2: Select Services from the header menu
    // Use an accessible role-based locator for the Services link.
    const servicesLinks = page.getByRole('link', { name: 'Services' });
    await servicesLinks.first().click();
    // Wait for Services page to load by asserting a URL pattern that includes /services
    await expect(page).toHaveURL(/\/services/);

    // Step 3: Click Explore Our Client Work
    await page.getByRole('link', { name: 'Explore Our Client Work' }).click();
    // Wait for Client Work page to load (URL pattern may include /client-work or /services/client-work)
    await expect(page).toHaveURL(/client-work/);

    // Step 4: Verify Client Work text is visible
    await expect(page.getByRole('heading', { name: 'Client Work' })).toBeVisible();
  });
});
