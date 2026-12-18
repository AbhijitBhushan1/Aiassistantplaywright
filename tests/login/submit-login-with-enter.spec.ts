import { login_data_generator } from '../../src/Utils/fake_data_createor';
import { test } from '../../src/fixtures/Authfixture'
import { expect } from '@playwright/test';
import LoginPage from '../../src/pages/loginPage';

  test('Submit the login form with the Enter key', async ({ page }) => {
    const loginPage=new LoginPage(page)
    const user = login_data_generator();
    await loginPage.navigateToLogin();
    await loginPage.fillCredentials(user);
    await expect(loginPage.emailField).toHaveValue(user.email);
    await expect(loginPage.passwordField).toHaveValue(user.password);
    await loginPage.submitWithEnter();
    await expect(page).toHaveURL(/route=account\/login/);
    await expect(loginPage.warningMessage).toBeVisible();
  });

