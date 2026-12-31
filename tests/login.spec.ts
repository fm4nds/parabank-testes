import { expect, test } from '../fixtures/test';
import { gerarSenha, gerarUsername } from '../utils/geradorDadosTeste';

test.describe('Login', () => {
  test(
    'CT-01 - Deve entrar com credenciais válidas',
    { tag: '@smoke' },
    async ({ usuario, paginaLogin, paginaContas }) => {
      await paginaLogin.sair();

      await paginaLogin.entrar(usuario.username, usuario.password);

      await expect(paginaContas.tituloResumo).toBeVisible();
    }
  );

  test('CT-02 - Deve recusar senha incorreta', async ({ usuario, paginaLogin }) => {
    await paginaLogin.sair();

    await paginaLogin.entrar(usuario.username, gerarSenha());

    await expect(paginaLogin.erro).toHaveText('The username and password could not be verified.');
  });

  test('CT-03 - Deve recusar usuário inexistente', async ({ paginaLogin }) => {
    await paginaLogin.abrir();

    await paginaLogin.entrar(gerarUsername(), gerarSenha());

    await expect(paginaLogin.erro).toHaveText('The username and password could not be verified.');
  });

  test('CT-04 - Deve exigir usuário e senha', async ({ paginaLogin }) => {
    await paginaLogin.abrir();

    await paginaLogin.entrar('', '');

    await expect(paginaLogin.erro).toHaveText('Please enter a username and password.');
  });
});
