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
    await expect(menu.getByRole('link', { name: 'Home' })).toHaveAttribute(
      'aria-current',
      'page',
    );
    await menu.getByRole('link', { name: 'About' }).click();
    await expect(page).toHaveURL('/about');
    await expect(menu).toBeHidden();
  });

  test.describe('touch navigation', () => {
    test.use({ hasTouch: true, viewport: { width: 390, height: 844 } });

    test('keeps the backdrop stationary as the drawer opens', async ({
      page,
    }) => {
      const open = page.getByRole('button', { name: 'Open navigation menu' });
      const offset = await open.evaluate(async (button: HTMLButtonElement) => {
        button.click();
        // Check while autofocus can still scroll the offscreen close button into view.
        await new Promise(requestAnimationFrame);
        return button.popoverTargetElement?.scrollLeft;
      });
      expect(offset).toBe(0);
      await expect(
        page.getByRole('button', { name: 'Close navigation menu' }),
      ).toBeFocused();
    });

    test('tapping the backdrop does not activate the link underneath', async ({
      page,
    }) => {
      const about = page.getByRole('link', { name: 'About me' });
      const point = await about.evaluate((link) => {
        const { x, y, height } = link.getBoundingClientRect();
        return { x: x + 8, y: y + height / 2 };
      });

      await page.getByRole('button', { name: 'Open navigation menu' }).tap();
      const menu = page.getByRole('navigation', { name: 'Mobile' });
      await expect(menu).toBeInViewport({ ratio: 1 });
      await page.touchscreen.tap(point.x, point.y);
      await expect(menu).toBeHidden();
      await expect(page).toHaveURL('/');
    });
  });

  test('keeps controls in reach in landscape and restores keyboard focus', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 640, height: 320 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    const open = page.getByRole('button', { name: 'Open navigation menu' });
    const menu = page.getByRole('navigation', { name: 'Mobile' });
    await open.press('Enter');
    await expect(
      page.getByRole('button', { name: 'Close navigation menu' }),
    ).toBeFocused();
    const cv = menu.getByRole('link', { name: 'View my CV' });
    await expect(cv).toBeInViewport({ ratio: 1 });
    await expect(cv).toHaveAttribute('href', '/cv');
    await menu
      .getByRole('button', { name: 'Color mode toggle' })
      .press('Enter');
    await expect(page.locator('html')).not.toHaveClass(/dark/);
    await expect(menu).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(menu).toBeHidden();
    await expect(open).toBeFocused();
  });
});
