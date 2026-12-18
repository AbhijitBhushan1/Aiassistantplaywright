import { Page } from '@playwright/test';
import BasePage from './BasePage'
import type { LoginTestData } from '../Utils/fake_data_createor';

export default class LoginPage extends BasePage {
  readonly emailField = this.page.getByRole('textbox', { name: 'E-Mail Address' });
  readonly passwordField = this.page.getByRole('textbox', { name: 'Password' });
  readonly loginButton = this.page.getByRole('button', { name: 'Login', exact: true });
  readonly warningMessage = this.page.getByText('Warning: No match for E-Mail Address and/or Password.');
  readonly validationFeedback = this.page.getByText(
    /required|enter.*(email|password)|(?:email|password).*required|credentials/i,
  );
  readonly accountBreadcrumb = this.page.getByRole('link', { name: 'Account', exact: true });
  readonly loginBreadcrumb = this.page.getByRole('link', { name: 'Login', exact: true });
  readonly returningCustomerHeading = this.page.getByRole('heading', { name: 'Returning Customer' });
  readonly newCustomerHeading = this.page.getByRole('heading', { name: 'New Customer' });
  readonly newCustomerDescription = this.page.getByText(
    'By creating an account you will be able to shop faster',
  );
  readonly forgottenPasswordLink = this.page.getByRole('link', { name: 'Forgotten Password', exact: true });
  readonly sidebarForgottenPasswordLink = this.page
    .getByRole('complementary')
    .getByRole('link', { name: /Forgotten Password/ });
  readonly registrationLink = this.page.getByRole('link', { name: 'Continue', exact: true });

  constructor(page: Page) {
    super(page);
  }

  async navigateToLogin(): Promise<void> {
    await this.page.goto('/index.php?route=account/login', { waitUntil: 'domcontentloaded' });
  }

  async navigateToHome(): Promise<void> {
    await this.page.goto('/', { waitUntil: 'domcontentloaded' });
  }

  async openLoginFromAccountMenu(): Promise<void> {
    await this.page.getByRole('link', { name: /My account/ }).hover();
    await this.page.getByRole('link', { name: 'Login', exact: true }).click();
  }

  async navigateFromHomeToLogin(): Promise<void> {
    await this.navigateToHome();
    await this.openLoginFromAccountMenu();
  }

  async fillEmail(email: string): Promise<void> {
    await this.emailField.fill(email);
  }

  async fillPassword(password: string): Promise<void> {
    await this.passwordField.fill(password);
  }

  async fillCredentials(credentials: Pick<LoginTestData, 'email' | 'password'>): Promise<void> {
    await this.fillEmail(credentials.email);
    await this.fillPassword(credentials.password);
  }

  async submit(): Promise<void> {
    await this.loginButton.click();
  }

  async submitWithEnter(): Promise<void> {
    await this.passwordField.press('Enter');
  }

  async openForgottenPassword(): Promise<void> {
    await this.forgottenPasswordLink.click();
  }

  async openRegistration(): Promise<void> {
    await this.registrationLink.click();
  }

  async returnToLoginFromRecovery(): Promise<void> {
    await this.page.getByRole('link', { name: 'Back', exact: true }).click();
  }

  async click_login_button(): Promise<void> {
    await this.navigateFromHomeToLogin();
  }

  async emailAddress(email: string): Promise<void> {
    await this.fillEmail(email);
  }

  async password(password: string): Promise<void> {
    await this.fillPassword(password);
  }

  async login(): Promise<void> {
    await this.submit();
  }
}