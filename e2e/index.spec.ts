import { expect, test } from '@playwright/test';

test.describe('Index Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:3000', { waitUntil: 'domcontentloaded' });
  });

  test('should display correct heading', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Hey, I’m Aaron');
  });

  test('fits a narrow phone and closes the menu after navigation', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await expect(
      page.getByRole('link', { name: 'View my CV' }),
    ).toHaveAttribute('href', '/cv');
    const width = await page.evaluate(
      () => document.documentElement.scrollWidth,
    );
    expect(width).toBeLessThanOrEqual(320);

    await page.getByRole('button', { name: 'Open navigation menu' }).click();
    const menu = page.getByRole('navigation', { name: 'Mobile' });
    await menu.getByRole('link', { name: 'About' }).click();
    await expect(page).toHaveURL('/about');
    await expect(menu).toBeHidden();
  });
});
