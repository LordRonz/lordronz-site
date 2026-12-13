import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  // Tests must not increment the public view counter.
  await page.route('**/blog/**', (route) => {
    if (route.request().method() !== 'POST') return route.continue();
    return route.fulfill({
      contentType: 'text/x-component',
      body: '0:{"a":"$@1","f":"","b":"test"}\n1:412\n',
    });
  });
  await page.route('**/api/content/**', (route) =>
    route.fulfill({ json: { result: { currentViews: 412 } } }),
  );
  await page.route('https://giscus.app/**', (route) =>
    route.fulfill({ contentType: 'text/html', body: '' }),
  );
  await page.goto('/blog/swiftui-routing');
  await expect(page.getByText('412 views')).toBeVisible();
});

test('marks Blog as the current section on an article', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole('button', { name: 'Open navigation menu' }).click();
  const menu = page.getByRole('navigation', { name: 'Mobile' });
  await expect(menu.getByRole('link', { name: 'Blog' })).toHaveAttribute(
    'aria-current',
    'location',
  );
  await expect(menu.locator('[aria-current]')).toHaveCount(1);
  await page.setViewportSize({ width: 1024, height: 768 });
  await expect(menu).toBeHidden();
});

test('navigates the article and its translation on a phone', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 640 });
  const toggle = page.getByRole('button', { name: 'Contents' });
  const contents = page.getByRole('navigation', { name: 'Contents' });
  await toggle.press('Enter');
  await contents
    .getByRole('link', { name: 'Navigator Pattern' })
    .press('Enter');
  await expect(page).toHaveURL(/#navigator-pattern$/);
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await expect(page.locator('#navigator-pattern')).toBeInViewport();
  const top = await page
    .locator('#navigator-pattern')
    .evaluate((el) => el.getBoundingClientRect().top);
  expect(top).toBeGreaterThanOrEqual(68);
  expect(top).toBeLessThan(151);
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(320);
  await page.getByRole('link', { name: 'Back to top' }).click();
  await page.getByRole('link', { name: 'Bahasa Indonesia' }).click();
  await expect(page.locator('main h1')).toHaveAttribute('lang', 'id');
  await expect(
    page.getByRole('link', { name: 'English', exact: true }),
  ).toHaveAttribute('href', '/blog/swiftui-routing');
  await expect(
    page
      .getByRole('navigation', { name: 'Adjacent blog posts' })
      .locator('a')
      .first(),
  ).toHaveAttribute('href', /^\/blog\/id-/);
});

test('wraps long inline code on a phone and keeps wide code blocks scrollable', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto('/blog/react-native-ios-notification');
  const inline = page.locator('strong code').filter({
    hasText: 'OneSignalExtension.didReceiveNotificationExtensionRequest',
  });

  // An inline wrapper can override the wrapping inherited from the article.
  await inline.evaluate((code) => {
    const wrapper = code.parentElement!;
    wrapper.style.overflowWrap = 'normal';
    wrapper.style.whiteSpace = 'nowrap';
  });
  expect(
    await inline.evaluate((code) => code.getClientRects().length),
  ).toBeGreaterThan(1);
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(320);

  const block = page.locator('pre').first();
  await expect(block).toHaveCSS('overflow-x', 'auto');
  expect(await block.evaluate((pre) => pre.scrollWidth > pre.clientWidth)).toBe(
    true,
  );
});

test('keeps Contents within reach while reading a long post on a phone', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/blog/advent-of-code-2024');
  const contents = page.getByRole('navigation', { name: 'Contents' });
  const toggle = contents.getByRole('button', { name: 'Contents' });
  const heading = page.locator('#explanation-3');
  await heading.evaluate((el) => el.scrollIntoView({ behavior: 'instant' }));
  await expect(toggle).toBeInViewport({ ratio: 1 });
  const position = await page.evaluate(() => window.scrollY);

  await toggle.click();
  const current = contents.locator('[href="#explanation-3"]');
  await expect(current).toHaveAttribute('aria-current', 'location');
  await expect(current).toBeInViewport({ ratio: 1 });
  expect(await page.evaluate(() => window.scrollY)).toBe(position);
  await page.keyboard.press('Escape');
  await expect(toggle).toBeFocused();
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');

  await toggle.click();
  await contents.getByRole('link', { name: 'Introduction' }).click();
  await expect(page).toHaveURL(/#introduction$/);
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await expect(toggle).toBeInViewport({ ratio: 1 });
  const bottom = await toggle.evaluate(
    (el) => el.getBoundingClientRect().bottom,
  );
  const top = await page
    .locator('#introduction')
    .evaluate((el) => el.getBoundingClientRect().top);
  expect(top).toBeGreaterThan(bottom);
});

test('keeps the current section in sync and copies the post URL and code separately', async ({
  page,
}) => {
  await page.evaluate(() =>
    Object.defineProperty(navigator, 'clipboard', {
      value: {
        writeText: (text: string) => {
          document.body.dataset.clipboard = text;
        },
      },
    }),
  );
  const contents = page.getByRole('navigation', { name: 'Contents' });
  const section = contents.getByRole('link', { name: 'NavigationStack usage' });
  await section.click();
  await expect(section).toHaveAttribute('aria-current', 'location');
  await page.getByRole('button', { name: 'Copy link' }).click();
  await expect(page.locator('body')).toHaveAttribute(
    'data-clipboard',
    /\/blog\/swiftui-routing$/,
  );
  const code = page.locator('pre').first();
  const copy = page.getByRole('button', { name: 'Copy code' }).first();
  await copy.click();
  await expect(copy).toHaveText('Copied');
  expect(await page.locator('body').getAttribute('data-clipboard')).toBe(
    await code.textContent(),
  );
  const color = () =>
    code.evaluate((el) => getComputedStyle(el).backgroundColor);
  const initial = await color();
  await page.getByRole('button', { name: 'Color mode toggle' }).click();
  await expect.poll(color).not.toBe(initial);
  await page.getByRole('link', { name: 'Back to top' }).click();
  await expect(
    contents.getByRole('link', { name: 'Introduction' }),
  ).toHaveAttribute('aria-current', 'location');
});

test('loads comments only when the reader nears the end', async ({ page }) => {
  const comments = page.getByRole('region', { name: 'Comments' });
  const widget = comments.locator('giscus-widget');
  await expect(widget).toHaveCount(0);
  await comments.scrollIntoViewIfNeeded();
  await expect(widget).toHaveCount(1);
  await page.getByRole('link', { name: 'Back to top' }).click();
  await expect(widget).toHaveCount(1);
});

test('handles repeated section names in older posts', async ({ page }) => {
  await page.goto('/blog/advent-of-code-2024');
  await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
  const links = page
    .getByRole('navigation', { name: 'Contents' })
    .getByRole('link', { name: 'Explanation', exact: true });
  await expect(links).toHaveCount(4);
  await links.last().click();
  await expect(page).toHaveURL(/#explanation-3$/);
  await expect(page.locator('#explanation-3')).toBeInViewport();
  await expect(links.last()).toHaveAttribute('aria-current', 'location');
});
