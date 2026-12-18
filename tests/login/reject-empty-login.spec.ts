import { expect, test } from '../../src/fixtures/Authfixture';
import LoginPage from '../../src/pages/loginPage';

test.describe('Login Credential and Validation Outcomes', () => {
  test('Reject submission when both credential fields are empty', async ({ page }) => {
    const loginPage=new LoginPage(page)
    await loginPage.navigateToLogin();
    await expect(loginPage.emailField).toHaveValue('');
    await expect(loginPage.passwordField).toHaveValue('');
    await loginPage.submit();
    await expect(page).toHaveURL(/route=account\/login/);
    // The demo currently gives no feedback when both credential fields are empty.
    test.fixme(true, 'The login page silently ignores empty credentials instead of displaying validation feedback.');
    await expect(loginPage.validationFeedback).toBeVisible();
  });
});
