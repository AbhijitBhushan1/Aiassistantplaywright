import { expect, test } from '../../src/fixtures/Authfixture';
import LoginPage from '../../src/pages/loginPage';

test.describe('Login Recovery and Registration Navigation', () => {
  test('Open registration from the New Customer section', async ({ page}) => {
    const loginPage=new LoginPage(page);
    await loginPage.navigateToLogin();
    await loginPage.openRegistration();
    await expect(page).toHaveURL(/route=account\/register/);
    await expect(page).toHaveTitle('Register Account');
    await expect(page.getByRole('heading', { name: 'Register Account' })).toBeVisible();
    await expect(page.getByRole('group', { name: 'Your Personal Details' })).toBeVisible();
    await expect(page.getByRole('group', { name: 'Your Password' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Continue', exact: true })).toBeVisible();
  });
});
