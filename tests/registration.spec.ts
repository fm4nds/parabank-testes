import { expect, test } from '../fixtures/test';
import {
  generateRegistrationData,
  generatePassword,
  type RegistrationData,
} from '../utils/testData';

test.describe('Registration', () => {
  test.beforeEach(async ({ registrationPage }) => {
    await registrationPage.open();
  });

  test('TC-01 - Should register a user', { tag: '@smoke' }, async ({ page, registrationPage }) => {
    const data = generateRegistrationData();

    await registrationPage.register(data);

    await expect(registrationPage.successMessage).toBeVisible();
    await expect(page.getByRole('heading', { name: `Welcome ${data.username}` })).toBeVisible();
  });

  test('TC-02 - Should require the mandatory fields', async ({ registrationPage }) => {
    // phoneNumber is left out because ParaBank does not require it.
    const requiredFields: (keyof RegistrationData)[] = [
      'firstName',
      'lastName',
      'address',
      'city',
      'state',
      'zipCode',
      'ssn',
      'username',
      'password',
      'repeatedPassword',
    ];

    await registrationPage.registerButton.click();

    for (const field of requiredFields) {
      await expect.soft(registrationPage.error(field)).toContainText('is required');
    }
  });

  test('TC-03 - Should reject a password that does not match the confirmation', async ({
    registrationPage,
  }) => {
    await registrationPage.register(
      generateRegistrationData({ repeatedPassword: generatePassword() })
    );

    await expect(registrationPage.error('repeatedPassword')).toHaveText('Passwords did not match.');
  });

  for (const zipCode of ['123', '12345-6789-0', 'ABCDE']) {
    test(`TC-05 - Should accept the zip code "${zipCode}" without checking its format`, async ({
      registrationPage,
    }) => {
      await registrationPage.register(generateRegistrationData({ zipCode }));

      await expect(registrationPage.successMessage).toBeVisible();
    });
  }
});

test('TC-04 - Should reject a username that already exists', async ({
  user,
  registrationPage,
  loginPage,
}) => {
  await loginPage.logOut();
  await registrationPage.open();

  await registrationPage.register(generateRegistrationData({ username: user.username }));

  await expect(registrationPage.error('username')).toHaveText('This username already exists.');
});
