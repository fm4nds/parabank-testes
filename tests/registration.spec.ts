import { expect, test } from '../fixtures/test';
import { gerarDadosCadastro, gerarSenha, type DadosCadastro } from '../utils/geradorDadosTeste';

test.describe('Cadastro', () => {
  test.beforeEach(async ({ paginaCadastro }) => {
    await paginaCadastro.abrir();
  });

  test('CT-01 - Deve cadastrar um usuário', { tag: '@smoke' }, async ({ page, paginaCadastro }) => {
    const dados = gerarDadosCadastro();

    await paginaCadastro.cadastrar(dados);

    await expect(paginaCadastro.mensagemSucesso).toBeVisible();
    await expect(page.getByRole('heading', { name: `Welcome ${dados.username}` })).toBeVisible();
  });

  test('CT-02 - Deve exigir os campos obrigatórios', async ({ paginaCadastro }) => {
    // phoneNumber fica de fora porque o ParaBank não o exige.
    const obrigatorios: (keyof DadosCadastro)[] = [
      'firstName',
      'lastName',
      'address',
      'city',
      'state',
      'zipCode',
      'ssn',
      'username',
      'password',
      'repeatedPassword',
    ];

    await paginaCadastro.botaoRegistrar.click();

    for (const campo of obrigatorios) {
      await expect.soft(paginaCadastro.erro(campo)).toContainText('is required');
    }
  });

  test('CT-03 - Deve recusar senha diferente da confirmação', async ({ paginaCadastro }) => {
    await paginaCadastro.cadastrar(gerarDadosCadastro({ repeatedPassword: gerarSenha() }));

    await expect(paginaCadastro.erro('repeatedPassword')).toHaveText('Passwords did not match.');
  });

  for (const zipCode of ['123', '12345-6789-0', 'ABCDE']) {
    test(`CT-05 - Deve aceitar o zip code "${zipCode}" sem validar o formato`, async ({
      paginaCadastro,
    }) => {
      await paginaCadastro.cadastrar(gerarDadosCadastro({ zipCode }));

      await expect(paginaCadastro.mensagemSucesso).toBeVisible();
    });
  }
});

test('CT-04 - Deve recusar um username que já existe', async ({
  usuario,
  paginaCadastro,
  paginaLogin,
}) => {
  await paginaLogin.sair();
  await paginaCadastro.abrir();

  await paginaCadastro.cadastrar(gerarDadosCadastro({ username: usuario.username }));

  await expect(paginaCadastro.erro('username')).toHaveText('This username already exists.');
});
