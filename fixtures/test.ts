import { test as base, expect } from '@playwright/test';
import { PaginaCadastro } from '../pages/PaginaCadastro';
import { PaginaContas } from '../pages/PaginaContas';
import { PaginaLogin } from '../pages/PaginaLogin';
import { PaginaTransferencias } from '../pages/PaginaTransferencias';
import { gerarDadosCadastro, type DadosCadastro } from '../utils/geradorDadosTeste';

interface Fixtures {
  paginaCadastro: PaginaCadastro;
  paginaLogin: PaginaLogin;
  paginaContas: PaginaContas;
  paginaTransferencias: PaginaTransferencias;
  /** Usuário novo, já cadastrado e logado. Cada teste recebe o seu. */
  usuario: DadosCadastro;
}

export const test = base.extend<Fixtures>({
  paginaCadastro: async ({ page }, use) => use(new PaginaCadastro(page)),
  paginaLogin: async ({ page }, use) => use(new PaginaLogin(page)),
  paginaContas: async ({ page }, use) => use(new PaginaContas(page)),
  paginaTransferencias: async ({ page }, use) => use(new PaginaTransferencias(page)),
  usuario: async ({ paginaCadastro }, use) => {
    const dados = gerarDadosCadastro();
    await paginaCadastro.abrir();
    await paginaCadastro.cadastrar(dados);
    await expect(paginaCadastro.mensagemSucesso).toBeVisible();
    await use(dados);
  },
});

export { expect };
