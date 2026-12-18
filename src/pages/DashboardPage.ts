import type { Locator, Page } from '@playwright/test';
import BasePage from './BasePage';

export default class DashboardPage extends BasePage {
  readonly heading: Locator;
  readonly ordersHeading: Locator;
  readonly accountInformationLink: Locator;
  readonly passwordChangeLink: Locator;
  readonly addressBookLink: Locator;
  readonly wishListLink: Locator;
  readonly newsletterLink: Locator;
  readonly orderHistoryLink: Locator;
  readonly logoutLink: Locator;

  constructor(public page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'My Account', exact: true });
    this.ordersHeading = page.getByRole('heading', { name: 'My Orders', exact: true });
    this.accountInformationLink = page.getByRole('link', {
      name: /Edit your account information/,
    });
    this.passwordChangeLink = page.getByRole('link', { name: /Change your password/ });
    this.addressBookLink = page.getByRole('link', { name: /Modify your address book entries/ });
    this.wishListLink = page.getByRole('link', { name: /Modify your wish list/ });
    this.newsletterLink = page.getByRole('link', {
      name: /Subscribe \/ unsubscribe to newsletter/,
    });
    this.orderHistoryLink = page.getByRole('link', { name: /View your order history/ });
    this.logoutLink = page.getByRole('link', { name: /Logout/ });
  }


  async navigate(): Promise<void> {
    await this.page.goto('/index.php?route=account/account', { waitUntil: 'domcontentloaded' });
  }

  async openAccountInformation(): Promise<void> {
    await this.accountInformationLink.click();
  }

  async openPasswordChange(): Promise<void> {
    await this.passwordChangeLink.click();
  }

  async openAddressBook(): Promise<void> {
    await this.addressBookLink.click();
  }

  async openWishList(): Promise<void> {
    await this.wishListLink.click();
  }

  async openNewsletterSettings(): Promise<void> {
    await this.newsletterLink.click();
  }

  async openOrderHistory(): Promise<void> {
    await this.orderHistoryLink.click();
  }

  async logout(): Promise<void> {
    await this.logoutLink.click();
  }
}
