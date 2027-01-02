import { type Locator, type Page } from '@playwright/test';

export class PaginaLogin {
  readonly inputUsername: Locator;
  readonly inputPassword: Locator;
  readonly botaoLogin: Locator;
  readonly erro: Locator;

  constructor(private readonly page: Page) {
    this.inputUsername = page.locator('input[name="username"]');
    this.inputPassword = page.locator('input[name="password"]');
    this.botaoLogin = page.getByRole('button', { name: 'Log In' });
    this.erro = page.locator('#rightPanel .error');
  }

  async abrir(): Promise<void> {
    await this.page.goto('/parabank/index.htm');
  }

  async entrar(username: string, password: string): Promise<void> {
    await this.inputUsername.fill(username);
    await this.inputPassword.fill(password);
    await this.botaoLogin.click();
  }

  async sair(): Promise<void> {
    await this.page.getByRole('link', { name: 'Log Out' }).click();
  }
}
