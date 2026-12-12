import { expect, test } from '@playwright/test';

test('shows the CV on a narrow screen without loading the PDF viewer', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto('/cv');

  await expect(page.getByRole('heading', { level: 1 })).toContainText(
    'Aaron Christopher Tanhar',
  );
  await expect(page.getByRole('heading', { level: 2 })).toHaveText([
    'Experience',
    'Education',
    'Award',
  ]);
  await expect(page.locator('iframe')).toHaveCount(0);
  await expect(
    page.getByRole('link', { name: 'Download PDF' }),
  ).toHaveAttribute('href', /export=download/);
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(320);
});

test('opens and closes the PDF with the keyboard and keeps the Drive link available', async ({
  page,
}) => {
  await page.route('https://drive.google.com/**', (route) =>
    route.fulfill({ contentType: 'text/html', body: '' }),
  );
  await page.goto('/cv');
  const link = page.getByRole('link', { name: 'View full CV' });
  await link.press('Enter');
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  await expect(
    dialog.getByRole('link', { name: 'Open in Google Drive' }),
  ).toHaveAttribute('href', /\/view$/);
  await expect(dialog.locator('iframe')).toHaveAttribute('src', /\/preview$/);
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(page.locator('iframe')).toHaveCount(0);
  await expect(link).toBeFocused();
});
