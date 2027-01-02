import { expect, type Locator, type Page } from '@playwright/test';

export type TipoConta = 'CHECKING' | 'SAVINGS';

export class PaginaContas {
  readonly tituloResumo: Locator;
  readonly tituloContaAberta: Locator;
  readonly novaConta: Locator;
  readonly tipoContaDetalhe: Locator;
  private readonly selectTipo: Locator;
  private readonly selectContaOrigem: Locator;
  private readonly botaoAbrir: Locator;

  constructor(private readonly page: Page) {
    this.tituloResumo = page.getByRole('heading', { name: 'Accounts Overview' });
    this.tituloContaAberta = page.getByRole('heading', { name: 'Account Opened!' });
    this.novaConta = page.locator('#newAccountId');
    this.tipoContaDetalhe = page.locator('#accountType');
    this.selectTipo = page.locator('#type');
    this.selectContaOrigem = page.locator('#fromAccountId');
    this.botaoAbrir = page.getByRole('button', { name: 'Open New Account' });
  }

  async abrirResumo(): Promise<void> {
    await this.page.goto('/parabank/overview.htm');
  }

  contaNoResumo(id: string): Locator {
    return this.page.locator('#accountTable').getByRole('link', { name: id, exact: true });
  }

  /** Abre uma conta e devolve o número dela. */
  async abrirConta(tipo: TipoConta): Promise<string> {
    await this.page.goto('/parabank/openaccount.htm');
    // As contas de origem chegam por AJAX. Sem esperar, o envio sai sem conta.
    await expect(this.selectContaOrigem.locator('option')).not.toHaveCount(0);
    await this.selectTipo.selectOption(tipo);
    await this.botaoAbrir.click();
    await expect(this.novaConta).toHaveText(/^\d+$/);
    return this.novaConta.innerText();
  }
}
