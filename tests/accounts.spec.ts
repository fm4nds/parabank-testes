import { expect, test } from '../fixtures/test';
import { type AccountType } from '../pages/AccountsPage';

// The user fixture registers and logs in before each test.
test.describe('Accounts', () => {
  test.beforeEach(async ({ user }) => {
    expect(user.username).toBeTruthy();
  });

  for (const [id, type] of [
    ['TC-01', 'SAVINGS'],
    ['TC-02', 'CHECKING'],
  ] as [string, AccountType][]) {
    test(`${id} - Should open a ${type} account`, async ({ accountsPage }) => {
      const account = await accountsPage.openAccount(type);

      await expect(accountsPage.accountOpenedHeading).toBeVisible();
      await accountsPage.newAccountNumber.click();
      await expect(accountsPage.accountTypeDetail).toHaveText(type);
      expect(account).toMatch(/^\d+$/);
    });
  }

  test('TC-03 - Should list the new account in the overview', async ({ accountsPage }) => {
    const account = await accountsPage.openAccount('SAVINGS');

    await accountsPage.openOverview();

    await expect(accountsPage.accountInOverview(account)).toBeVisible();
  });
});
