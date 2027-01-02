import { expect, test } from '../fixtures/test';

test.describe('Transfers', () => {
  test.beforeEach(async ({ user }) => {
    expect(user.username).toBeTruthy();
  });

  test(
    'TC-01 - Should transfer between accounts',
    { tag: '@smoke' },
    async ({ accountsPage, transferPage }) => {
      const newAccount = await accountsPage.openAccount('SAVINGS');
      await transferPage.open();

      const { fromAccount } = await transferPage.transfer('50', newAccount);

      await expect(transferPage.successHeading).toBeVisible();
      await expect(transferPage.result).toContainText(
        `$50.00 has been transferred from account #${fromAccount} to account #${newAccount}`
      );
    }
  );

  for (const [id, description, amount] of [
    ['TC-02', 'an empty', ''],
    ['TC-03', 'a non-numeric', 'abc'],
  ]) {
    test(`${id} - Should reject ${description} amount`, async ({ transferPage }) => {
      await transferPage.open();

      await transferPage.transfer(amount);

      await expect(transferPage.errorHeading).toBeVisible();
      await expect(transferPage.successHeading).toBeHidden();
    });
  }
});
