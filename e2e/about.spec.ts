import { expect, test } from '@playwright/test';

test.describe('About Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:3000/about', {
      waitUntil: 'domcontentloaded',
    });
  });

  test('should display correct heading', async ({ page }) => {
    await expect(page.locator('h1')).toContainText(
      "Hey, I'm Aaron Christopher",
    );
  });

  test('identifies the current page and keeps the profile links', async ({
    page,
  }) => {
    await expect(
      page.getByRole('link', { name: 'About', exact: true }),
    ).toHaveAttribute('aria-current', 'page');
    await expect(
      page.getByRole('link', { name: 'View my CV' }),
    ).toHaveAttribute('href', 'https://go.aaronct.dev/academic_resume');
    await expect(page.getByRole('link', { name: 'My links' })).toHaveAttribute(
      'href',
      'https://go.aaronct.dev',
    );
  });

  test('opens tech notes with the keyboard on a narrow screen', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    const technologies = page.locator('main summary');
    await expect(technologies).toHaveCount(18);
    const swift = technologies.filter({ hasText: 'Swift' });
    const app = page.getByRole('link', { name: 'Moco Kids' });
    await expect(app).toBeHidden();
    await swift.press('Enter');
    await expect(app).toBeVisible();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(320);
    await swift.press('Space');
    await expect(app).toBeHidden();
  });
});
