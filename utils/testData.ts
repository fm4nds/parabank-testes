import { faker } from '@faker-js/faker';

export interface DadosCadastro {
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

export function gerarDadosCadastro(sobrescrever: Partial<DadosCadastro> = {}): DadosCadastro {
  const password = gerarSenha();
  return {
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    address: faker.location.streetAddress(),
    city: faker.location.city(),
    state: faker.location.state({ abbreviated: true }),
    zipCode: faker.location.zipCode(),
    phoneNumber: faker.string.numeric(11),
    ssn: faker.string.numeric(9),
    username: gerarUsername(),
    password,
    repeatedPassword: password,
    ...sobrescrever,
  };
}

export function gerarSenha(): string {
  return faker.internet.password({ length: 12 });
}

/** O banco é compartilhado, então o username precisa ser único. */
export function gerarUsername(): string {
  return `usr${faker.string.alphanumeric({ length: 12, casing: 'lower' })}`;
}
