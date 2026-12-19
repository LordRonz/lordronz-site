import { expect, test } from '@playwright/test';

test.describe('Not Found Page', () => {
  test.beforeEach(async ({ page }) => {
    const response = await page.goto('/404', {
      waitUntil: 'domcontentloaded',
    });
    expect(response?.status()).toBe(404);
  });

  test('should display correct heading', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('404');
    await expect(page.locator('h2')).toContainText('Page not found');
  });

  test('offers one way home in the main content', async ({ page }) => {
    const links = page.getByRole('main').getByRole('link');
    await expect(links).toHaveCount(1);
    await expect(links).toHaveAccessibleName('Back to home');
    await links.click();
    await expect(page).toHaveURL('/');
    await expect(page.locator('h1')).toContainText('Hey, I’m Aaron');
  });
});
