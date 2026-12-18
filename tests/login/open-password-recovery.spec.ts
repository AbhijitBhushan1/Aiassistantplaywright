import { expect, test } from '../../src/fixtures/Authfixture';
import LoginPage from '../../src/pages/loginPage';

test.describe('Login Recovery and Registration Navigation', () => {
  test('Open password recovery from the login form', async ({ page}) => {
    const loginPage=new LoginPage(page)
    await loginPage.navigateToLogin();
    await loginPage.openForgottenPassword();
    await expect(page).toHaveURL(/route=account\/forgotten/);
    await expect(page).toHaveTitle('Forgot Your Password?');
    await expect(page.getByRole('heading', { name: 'Forgot Your Password?' })).toBeVisible();
    await expect(page.getByText('Enter the e-mail address associated with your account.', { exact: false })).toBeVisible();
    await expect(page.getByRole('group', { name: 'Your E-Mail Address' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Continue', exact: true })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Back', exact: true })).toBeVisible();
    await loginPage.returnToLoginFromRecovery();
    await expect(page).toHaveURL(/route=account\/login/);
    await expect(page).toHaveTitle('Account Login');
    await expect(loginPage.emailField).toBeVisible();
    await expect(loginPage.passwordField).toBeVisible();
  });
});
