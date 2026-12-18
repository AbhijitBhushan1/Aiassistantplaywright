import { expect, test } from '../../src/fixtures/Authfixture';
import LoginPage from '../../src/pages/loginPage';

test.describe('Login Page Rendering and Interaction', () => {
  test('Render login page from the configured base URL', async ({ page }) => {
    const loginPage=new LoginPage(page)
    test.setTimeout(60_000);
    await loginPage.navigateToHome();
    await expect(page).toHaveTitle('Your Store');
    await loginPage.openLoginFromAccountMenu();
    await expect(page).toHaveURL(/route=account\/login/);
    await expect(page).toHaveTitle('Account Login');
    await expect(loginPage.accountBreadcrumb).toBeVisible();
    await expect(loginPage.loginBreadcrumb).toBeVisible();
    await expect(loginPage.returningCustomerHeading).toBeVisible();
    await expect(loginPage.emailField).toBeVisible();
    await expect(loginPage.passwordField).toBeVisible();
    await expect(loginPage.loginButton).toBeVisible();
    await expect(loginPage.newCustomerHeading).toBeVisible();
    await expect(loginPage.newCustomerDescription).toBeVisible();
    await expect(loginPage.registrationLink).toBeVisible();
    await expect(loginPage.forgottenPasswordLink).toBeVisible();
  });
});
