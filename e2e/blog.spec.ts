import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/blog');
});

test('combines topics with search and clears filters when switching language', async ({
  page,
}) => {
  const search = page.getByRole('searchbox', { name: 'Search posts' });
  const posts = page.locator('main li a');
  await search.fill('  SWIFTUI ');
  await expect(posts.first()).toHaveAttribute('href', '/blog/swiftui-routing');
  await page.getByRole('button', { name: 'Bahasa Indonesia' }).click();
  await expect(search).toHaveValue('');
  await expect(posts.first()).toHaveAttribute('href', /^\/blog\/id-/);

  await page.getByRole('button', { name: 'Topics' }).click();
  const dialog = page.getByRole('dialog');
  await dialog.getByRole('button', { name: 'swift', exact: true }).click();
  await dialog.getByRole('button', { name: 'ios', exact: true }).click();
  await expect(dialog.getByRole('button', { name: 'retro' })).toBeDisabled();
  await dialog.getByRole('button', { name: /^Show/ }).click();
  await search.fill('NavigationStack');
  await expect(posts.first()).toHaveAttribute(
    'href',
    '/blog/id-swiftui-routing',
  );

  await search.fill('no-such-post');
  await expect(page.getByText('No posts found')).toBeVisible();
  await page.getByRole('button', { name: 'Clear filters' }).click();
  await expect(search).toHaveValue('');
  await expect(
    page.getByRole('button', { name: 'Topics', exact: true }),
  ).toBeVisible();
});

test('keeps chronological sorting across a reload', async ({ page }) => {
  const sort = page.getByRole('combobox', { name: 'Sort posts' });
  const dates = page.locator('main time');
  const oldest = await dates.last().getAttribute('datetime');
  await sort.selectOption({ label: 'Oldest' });
  await expect(dates.first()).toHaveAttribute('datetime', oldest!);
  await page.reload();
  await expect(sort).toHaveValue('oldest');
  await expect(dates.first()).toHaveAttribute('datetime', oldest!);
});

test('keeps search in place as the result list shrinks', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1080 });
  const search = page.getByRole('searchbox');
  const top = await search.evaluate(
    (input) => input.getBoundingClientRect().top,
  );
  await search.fill('no-such-post');
  await expect(page.getByText('No posts found')).toBeVisible();
  expect(
    await search.evaluate((input) => input.getBoundingClientRect().top),
  ).toBe(top);
});

test('topic picker works with a keyboard on narrow screens', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 640 });
  const trigger = page.getByRole('button', { name: 'Topics', exact: true });
  await trigger.press('Enter');
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(trigger).toBeFocused();
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(320);
});
