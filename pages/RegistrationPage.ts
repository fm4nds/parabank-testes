import { type Locator, type Page } from '@playwright/test';
import { type RegistrationData } from '../utils/testData';

const FIELD_IDS: Record<keyof RegistrationData, string> = {
  firstName: 'customer.firstName',
  lastName: 'customer.lastName',
  address: 'customer.address.street',
  city: 'customer.address.city',
  state: 'customer.address.state',
  zipCode: 'customer.address.zipCode',
  phoneNumber: 'customer.phoneNumber',
  ssn: 'customer.ssn',
  username: 'customer.username',
  password: 'customer.password',
  repeatedPassword: 'repeatedPassword',
};

export class RegistrationPage {
  readonly registerButton: Locator;
  readonly successMessage: Locator;

  constructor(private readonly page: Page) {
    this.registerButton = page.getByRole('button', { name: 'Register' });
    this.successMessage = page.getByText('Your account was created successfully');
  }

  // ParaBank's HTML does not link a <label> to each field, so the id is the most stable selector.
  field(name: keyof RegistrationData): Locator {
    return this.page.locator(`[id="${FIELD_IDS[name]}"]`);
  }

  error(name: keyof RegistrationData): Locator {
    return this.page.locator(`[id="${FIELD_IDS[name]}.errors"]`);
  }

  async open(): Promise<void> {
    await this.page.goto('/parabank/register.htm');
  }

  async register(data: RegistrationData): Promise<void> {
    for (const name of Object.keys(FIELD_IDS) as (keyof RegistrationData)[]) {
      await this.field(name).fill(data[name]);
    }
    await this.registerButton.click();
  }
}
