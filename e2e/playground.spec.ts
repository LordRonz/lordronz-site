import { expect, test } from '@playwright/test';

test('the playground links lead to working demonstrations and a playable game', async ({
  page,
}) => {
  await page.goto('/components');
  const demo = page
    .getByRole('button', { name: 'Button', exact: true })
    .first();
  await demo.click();
  await expect(page.getByRole('button', { name: 'Done' })).toBeVisible();

  const playground = page.getByRole('navigation', { name: 'Playground' });
  await playground.getByRole('link', { name: 'Tic-tac-toe' }).click();
  const board = page.getByRole('group', { name: 'Tic-tac-toe board' });
  const cells = board.getByRole('button');
  const status = page.locator('main').getByRole('status');
  await cells.first().press('Enter');
  await expect(status).toHaveText('O’s turn');
  for (const index of [3, 1, 4, 2]) await cells.nth(index).click();
  await expect(status).toHaveText('X wins!');
  await expect(board.locator('[data-winning]')).toHaveCount(3);
  await expect(cells.last()).toBeDisabled();
  await page.getByRole('button', { name: 'Play again' }).click();
  await expect(status).toHaveText('X’s turn');
  await expect(board.getByRole('button', { name: /empty/ })).toHaveCount(9);
});

test('a failed quote request can be retried from the page', async ({
  page,
}) => {
  let calls = 0;
  await page.route('**/quotes-api/random*', (route) =>
    route.fulfill({
      json:
        ++calls === 1 ? [] : [{ quote: 'Second try.', author: 'Test author' }],
    }),
  );
  await page.goto('/quotes');
  await page.getByRole('button', { name: 'Try again' }).click();
  await expect(page.getByRole('blockquote')).toContainText('Second try.');
  await expect(page.getByText('— Test author')).toBeVisible();
});
