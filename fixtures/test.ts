import { test as base, expect } from '@playwright/test';
import { RegistrationPage } from '../pages/RegistrationPage';
import { AccountsPage } from '../pages/AccountsPage';
import { LoginPage } from '../pages/LoginPage';
import { TransferPage } from '../pages/TransferPage';
import { generateRegistrationData, type RegistrationData } from '../utils/testData';

interface Fixtures {
  registrationPage: RegistrationPage;
  loginPage: LoginPage;
  accountsPage: AccountsPage;
  transferPage: TransferPage;
  /** A new user, already registered and logged in. Each test gets its own. */
  user: RegistrationData;
}

export const test = base.extend<Fixtures>({
  registrationPage: async ({ page }, use) => use(new RegistrationPage(page)),
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  accountsPage: async ({ page }, use) => use(new AccountsPage(page)),
  transferPage: async ({ page }, use) => use(new TransferPage(page)),
  user: async ({ registrationPage }, use) => {
    const data = generateRegistrationData();
    await registrationPage.open();
    await registrationPage.register(data);
    await expect(registrationPage.successMessage).toBeVisible();
    await use(data);
  },
});

export { expect };
