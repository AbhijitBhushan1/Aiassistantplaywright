import { expect, test } from '../../src/fixtures/Authfixture';
import LoginPage from '../../src/pages/loginPage';

test.use({ screenshot: 'off', video: 'off' });

test.describe('Login Credential and Validation Outcomes', () => {
  test('Log in with a provisioned test account', async ({ page }) => {
    const loginPage=new LoginPage(page)
    await loginPage.navigateToLogin();
    await expect(loginPage.emailField).toBeVisible();
    await expect(loginPage.emailField).toHaveValue('');
    await expect(loginPage.passwordField).toBeVisible();
    await expect(loginPage.passwordField).toHaveValue('');
    const email = process.env.USERNAME;
    const password = process.env.PASSWORD;
    if (!email || !password) {
      throw new Error('Set USERNAME and PASSWORD to a provisioned test account before running this test.');
    }
    await loginPage.fillEmail(email);
    await loginPage.fillPassword(password);
    await expect(loginPage.emailField).toBeVisible();
    await expect(loginPage.passwordField).toHaveAttribute('type', 'password');
    await loginPage.submit();
    await expect(page).toHaveURL(/route=account\/account/);
    await expect(page.locator('#content').getByRole('heading', { name: 'My Account' })).toBeVisible();
    await expect(loginPage.warningMessage).toHaveCount(0);
  });
});
