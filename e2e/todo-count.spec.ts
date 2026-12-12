import { test, expect } from '@playwright/test';

test.describe('todo count', () => {
  test('shows remaining todos above the list and updates on add/delete', async ({ page }) => {
    await page.goto('./');

    const count = page.getByText(/\b\d+ left\b/);
    await expect(count).toBeVisible();
    const initialCount = Number((await count.textContent())?.match(/\d+/)?.[0]);
    expect(initialCount).toBeGreaterThanOrEqual(0);

    await page.getByRole('textbox').fill('new todo');
    await page.getByRole('button', { name: /add/i }).click();
    await expect(count).toHaveText(`${initialCount + 1} left`);

    const firstTodoDelete = page.getByRole('button', { name: /delete/i }).first();
    await firstTodoDelete.click();
    await expect(count).toHaveText(`${initialCount} left`);
  });
});
