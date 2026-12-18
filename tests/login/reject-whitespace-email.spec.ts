import { login_data_generator } from '../../src/Utils/fake_data_createor';
import { expect, test } from '../../src/fixtures/Authfixture';
import LoginPage from '../../src/pages/loginPage';

test.describe('Login Credential and Validation Outcomes', () => {
  test('Reject whitespace-only email input', async ({ page}) => {
    const user = login_data_generator();
    const loginPage=new LoginPage(page);
    await loginPage.navigateToLogin();
    await loginPage.fillEmail('   ');
    await loginPage.fillPassword(user.password);
    await expect(loginPage.emailField).toHaveValue('   ');
    await loginPage.submit();
    await expect(page).toHaveURL(/route=account\/login/);
    await expect(loginPage.warningMessage).toBeVisible();
  })
})
