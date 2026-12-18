import { test, expect } from '@playwright/test';

test.use({ screenshot: 'off', video: 'off' });

test('login with the configured test account', async ({ page }) => {
  const email = process.env.USERNAME;
  const password = process.env.PASSWORD;
  if (!email || !password) {
    throw new Error('Set USERNAME and PASSWORD to a provisioned test account before running this test.');
  }

  await page.goto('/index.php?route=account/login');
  await page.getByRole('textbox', { name: 'E-Mail Address' }).fill(email);
  await page.getByRole('textbox', { name: 'Password' }).fill(password);
  await page.getByRole('button', { name: 'Login', exact: true }).click();

  await expect(page).toHaveURL(/route=account\/account/);
  await expect(page.locator('#content').getByRole('heading', { name: 'My Account' })).toBeVisible();
});