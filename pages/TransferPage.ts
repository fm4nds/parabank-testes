import { expect, type Locator, type Page } from '@playwright/test';

export class TransferPage {
  readonly successHeading: Locator;
  readonly result: Locator;
  readonly errorHeading: Locator;
  private readonly amountInput: Locator;
  private readonly fromAccountSelect: Locator;
  private readonly toAccountSelect: Locator;
  private readonly transferButton: Locator;

  constructor(private readonly page: Page) {
    this.result = page.locator('#showResult');
    this.successHeading = page.getByRole('heading', { name: 'Transfer Complete!' });
    this.errorHeading = page.getByRole('heading', { name: 'Error!' });
    this.amountInput = page.locator('#amount');
    this.fromAccountSelect = page.locator('#fromAccountId');
    this.toAccountSelect = page.locator('#toAccountId');
    this.transferButton = page.getByRole('button', { name: 'Transfer' });
  }

  async open(): Promise<void> {
    await this.page.goto('/parabank/transfer.htm');
    await expect(this.fromAccountSelect.locator('option')).not.toHaveCount(0);
  }

  /** Makes the transfer and returns the accounts used. */
  async transfer(
    amount: string,
    toAccount?: string
  ): Promise<{ fromAccount: string; toAccount: string }> {
    await this.amountInput.fill(amount);
    if (toAccount) await this.toAccountSelect.selectOption(toAccount);
    const accounts = {
      fromAccount: await this.fromAccountSelect.inputValue(),
      toAccount: await this.toAccountSelect.inputValue(),
    };
    await this.transferButton.click();
    return accounts;
  }
}
