import { login_data_generator } from '../../src/Utils/fake_data_createor';
import { expect, test } from '../../src/fixtures/Authfixture';
import LoginPage from '../../src/pages/loginPage';

test.describe('Login Credential and Validation Outcomes', () => {
  test('Reject a non-existent email and incorrect password', async ({ page }) => {
    const loginPage=new LoginPage(page)
    const user = login_data_generator();
    await loginPage.navigateToLogin();
    await loginPage.fillCredentials(user);
    await expect(loginPage.emailField).toHaveValue(user.email);
    await loginPage.submit();
    await expect(page).toHaveURL(/route=account\/login/);
    await expect(loginPage.warningMessage).toBeVisible();
    await expect(loginPage.emailField).toHaveValue(user.email);
    await expect(loginPage.passwordField).toHaveValue(user.password);
  });
});
