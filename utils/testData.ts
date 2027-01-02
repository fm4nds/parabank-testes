import { faker } from '@faker-js/faker';

export interface RegistrationData {
  firstName: string;
  lastName: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  phoneNumber: string;
  ssn: string;
  username: string;
  password: string;
  repeatedPassword: string;
}

export function generateRegistrationData(
  overrides: Partial<RegistrationData> = {}
): RegistrationData {
  const password = generatePassword();
  return {
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    address: faker.location.streetAddress(),
    city: faker.location.city(),
    state: faker.location.state({ abbreviated: true }),
    zipCode: faker.location.zipCode(),
    phoneNumber: faker.string.numeric(11),
    ssn: faker.string.numeric(9),
    username: generateUsername(),
    password,
    repeatedPassword: password,
    ...overrides,
  };
}

export function generatePassword(): string {
  return faker.internet.password({ length: 12 });
}

/** The database is shared, so the username must be unique. */
export function generateUsername(): string {
  return `usr${faker.string.alphanumeric({ length: 12, casing: 'lower' })}`;
}
