import { expect, test } from '../fixtures/test';
import { generatePassword, generateUsername } from '../utils/testData';

test.describe('Login', () => {
  test(
    'TC-01 - Should log in with valid credentials',
    { tag: '@smoke' },
    async ({ user, loginPage, accountsPage }) => {
      await loginPage.logOut();

      await loginPage.logIn(user.username, user.password);

      await expect(accountsPage.overviewHeading).toBeVisible();
    }
  );

  test('TC-02 - Should reject a wrong password', async ({ user, loginPage }) => {
    await loginPage.logOut();

    await loginPage.logIn(user.username, generatePassword());

    await expect(loginPage.error).toHaveText('The username and password could not be verified.');
  });

  test('TC-03 - Should reject an unknown user', async ({ loginPage }) => {
    await loginPage.open();

    await loginPage.logIn(generateUsername(), generatePassword());

    await expect(loginPage.error).toHaveText('The username and password could not be verified.');
  });

  test('TC-04 - Should require a username and password', async ({ loginPage }) => {
    await loginPage.open();

    await loginPage.logIn('', '');

    await expect(loginPage.error).toHaveText('Please enter a username and password.');
  });
});
