import { expect, type Locator, type Page } from '@playwright/test';

export type AccountType = 'CHECKING' | 'SAVINGS';

export class AccountsPage {
  readonly overviewHeading: Locator;
  readonly accountOpenedHeading: Locator;
  readonly newAccountNumber: Locator;
  readonly accountTypeDetail: Locator;
  private readonly typeSelect: Locator;
  private readonly fromAccountSelect: Locator;
  private readonly openAccountButton: Locator;

  constructor(private readonly page: Page) {
    this.overviewHeading = page.getByRole('heading', { name: 'Accounts Overview' });
    this.accountOpenedHeading = page.getByRole('heading', { name: 'Account Opened!' });
    this.newAccountNumber = page.locator('#newAccountId');
    this.accountTypeDetail = page.locator('#accountType');
    this.typeSelect = page.locator('#type');
    this.fromAccountSelect = page.locator('#fromAccountId');
    this.openAccountButton = page.getByRole('button', { name: 'Open New Account' });
  }

  async openOverview(): Promise<void> {
    await this.page.goto('/parabank/overview.htm');
  }

  accountInOverview(id: string): Locator {
    return this.page.locator('#accountTable').getByRole('link', { name: id, exact: true });
  }

  /** Opens an account and returns its number. */
  async openAccount(type: AccountType): Promise<string> {
    await this.page.goto('/parabank/openaccount.htm');
    // The source accounts load over AJAX. Without this wait, the form is sent with no account.
    await expect(this.fromAccountSelect.locator('option')).not.toHaveCount(0);
    await this.typeSelect.selectOption(type);
    await this.openAccountButton.click();
    await expect(this.newAccountNumber).toHaveText(/^\d+$/);
    return this.newAccountNumber.innerText();
  }
}
