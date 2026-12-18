import { expect, test } from '../../src/fixtures/Authfixture';
import LoginPage from '../../src/pages/loginPage';

test.describe('Login Recovery and Registration Navigation', () => {
  test('Keep login and recovery destinations distinct', async ({ page }) => {
    const loginPage=new LoginPage(page)
    await loginPage.navigateToLogin();
    await expect(loginPage.forgottenPasswordLink).toHaveAttribute('href', /route=account\/forgotten/);
    await expect(loginPage.sidebarForgottenPasswordLink).toHaveAttribute('href', /route=account\/forgotten/);
    await loginPage.openForgottenPassword();
    await expect(page).toHaveURL(/route=account\/forgotten/);
    await expect(page).toHaveTitle('Forgot Your Password?');
    await loginPage.returnToLoginFromRecovery();
    await expect(page).toHaveURL(/route=account\/login/);
    await loginPage.sidebarForgottenPasswordLink.click();
    await expect(page).toHaveURL(/route=account\/forgotten/);
    await loginPage.returnToLoginFromRecovery();
    await expect(page).toHaveURL(/route=account\/login/);
    await expect(page).toHaveTitle('Account Login');
  });
});
