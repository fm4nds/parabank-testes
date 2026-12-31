import { expect, test } from '../fixtures/test';
import { type TipoConta } from '../pages/PaginaContas';

// A fixture usuario faz o cadastro e o login antes de cada teste.
test.describe('Contas', () => {
  test.beforeEach(async ({ usuario }) => {
    expect(usuario.username).toBeTruthy();
  });

  for (const [ct, tipo] of [
    ['CT-01', 'SAVINGS'],
    ['CT-02', 'CHECKING'],
  ] as [string, TipoConta][]) {
    test(`${ct} - Deve abrir conta ${tipo}`, async ({ paginaContas }) => {
      const conta = await paginaContas.abrirConta(tipo);

      await expect(paginaContas.tituloContaAberta).toBeVisible();
      await paginaContas.novaConta.click();
      await expect(paginaContas.tipoContaDetalhe).toHaveText(tipo);
      expect(conta).toMatch(/^\d+$/);
    });
  }

  test('CT-03 - Deve listar a conta nova no resumo', async ({ paginaContas }) => {
    const conta = await paginaContas.abrirConta('SAVINGS');

    await paginaContas.abrirResumo();

    await expect(paginaContas.contaNoResumo(conta)).toBeVisible();
  });
});
