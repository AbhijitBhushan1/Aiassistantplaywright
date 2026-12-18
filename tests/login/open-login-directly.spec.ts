import { login_data_generator } from '../../src/Utils/fake_data_createor';
import { expect, test } from '../../src/fixtures/Authfixture';
import LoginPage from '../../src/pages/loginPage';

test.describe('Login Page Rendering and Interaction', () => {
  test('Open login directly and verify form semantics', async ({ page }) => {
    const loginPage=new LoginPage(page);
    const user = login_data_generator();
    await loginPage.navigateToLogin();
    await expect(page).toHaveTitle('Account Login');
    await expect(loginPage.emailField).toBeVisible();
    await expect(loginPage.passwordField).toBeVisible();
    await expect(loginPage.passwordField).toHaveAttribute('type', 'password');
    await expect(loginPage.loginButton).toBeVisible();
    await loginPage.fillCredentials(user);
    await expect(loginPage.emailField).toHaveValue(user.email);
    await expect(loginPage.passwordField).toHaveValue(user.password);
  });
});
