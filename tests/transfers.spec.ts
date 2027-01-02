import { expect, test } from '../fixtures/test';

test.describe('Transferências', () => {
  test.beforeEach(async ({ usuario }) => {
    expect(usuario.username).toBeTruthy();
  });

  test(
    'CT-01 - Deve transferir entre contas',
    { tag: '@smoke' },
    async ({ paginaContas, paginaTransferencias }) => {
      const contaNova = await paginaContas.abrirConta('SAVINGS');
      await paginaTransferencias.abrir();

      const { origem } = await paginaTransferencias.transferir('50', contaNova);

      await expect(paginaTransferencias.tituloSucesso).toBeVisible();
      await expect(paginaTransferencias.resultado).toContainText(
        `$50.00 has been transferred from account #${origem} to account #${contaNova}`
      );
    }
  );

  for (const [ct, descricao, valor] of [
    ['CT-02', 'vazio', ''],
    ['CT-03', 'com letras', 'abc'],
  ]) {
    test(`${ct} - Deve recusar valor ${descricao}`, async ({ paginaTransferencias }) => {
      await paginaTransferencias.abrir();

      await paginaTransferencias.transferir(valor);

      await expect(paginaTransferencias.tituloErro).toBeVisible();
      await expect(paginaTransferencias.tituloSucesso).toBeHidden();
    });
  }
});
