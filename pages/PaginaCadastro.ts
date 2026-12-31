import { type Locator, type Page } from '@playwright/test';
import { type DadosCadastro } from '../utils/geradorDadosTeste';

const IDS_CAMPOS: Record<keyof DadosCadastro, string> = {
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

export class PaginaCadastro {
  readonly botaoRegistrar: Locator;
  readonly mensagemSucesso: Locator;

  constructor(private readonly page: Page) {
    this.botaoRegistrar = page.getByRole('button', { name: 'Register' });
    this.mensagemSucesso = page.getByText('Your account was created successfully');
  }

  // O HTML do ParaBank não associa <label> aos campos, então o id é o seletor mais estável.
  campo(nome: keyof DadosCadastro): Locator {
    return this.page.locator(`[id="${IDS_CAMPOS[nome]}"]`);
  }

  erro(nome: keyof DadosCadastro): Locator {
    return this.page.locator(`[id="${IDS_CAMPOS[nome]}.errors"]`);
  }

  async abrir(): Promise<void> {
    await this.page.goto('/parabank/register.htm');
  }

  async cadastrar(dados: DadosCadastro): Promise<void> {
    for (const nome of Object.keys(IDS_CAMPOS) as (keyof DadosCadastro)[]) {
      await this.campo(nome).fill(dados[nome]);
    }
    await this.botaoRegistrar.click();
  }
}
