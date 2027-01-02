import { expect, type Locator, type Page } from '@playwright/test';

export class PaginaTransferencias {
  readonly tituloSucesso: Locator;
  readonly resultado: Locator;
  readonly tituloErro: Locator;
  private readonly inputValor: Locator;
  private readonly selectOrigem: Locator;
  private readonly selectDestino: Locator;
  private readonly botaoTransferir: Locator;

  constructor(private readonly page: Page) {
    this.resultado = page.locator('#showResult');
    this.tituloSucesso = page.getByRole('heading', { name: 'Transfer Complete!' });
    this.tituloErro = page.getByRole('heading', { name: 'Error!' });
    this.inputValor = page.locator('#amount');
    this.selectOrigem = page.locator('#fromAccountId');
    this.selectDestino = page.locator('#toAccountId');
    this.botaoTransferir = page.getByRole('button', { name: 'Transfer' });
  }

  async abrir(): Promise<void> {
    await this.page.goto('/parabank/transfer.htm');
    await expect(this.selectOrigem.locator('option')).not.toHaveCount(0);
  }

  /** Transfere e devolve as contas usadas. */
  async transferir(valor: string, destino?: string): Promise<{ origem: string; destino: string }> {
    await this.inputValor.fill(valor);
    if (destino) await this.selectDestino.selectOption(destino);
    const contas = {
      origem: await this.selectOrigem.inputValue(),
      destino: await this.selectDestino.inputValue(),
    };
    await this.botaoTransferir.click();
    return contas;
  }
}
