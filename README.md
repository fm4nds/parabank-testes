# ParaBank: testes E2E

Testes de ponta a ponta do [ParaBank](https://parabank.parasoft.com), um banco de demonstração, com Playwright e TypeScript.

**[Ver o relatório mais recente](https://fm4nds.github.io/parabank-testes/)**, publicado pelo GitHub Actions a cada execução na `main`.

## O que é testado

| Área           | Cenários                                                                             |
| -------------- | ------------------------------------------------------------------------------------ |
| Cadastro       | Sucesso, campos obrigatórios, senhas diferentes, username repetido, formatos de zip  |
| Login          | Sucesso, senha incorreta, usuário inexistente, campos vazios                         |
| Contas         | Abertura de Savings e Checking, conta nova no resumo                                 |
| Transferências | Transferência entre contas com valor, origem e destino conferidos; valores inválidos |

## Como executar

```bash
npm install
npx playwright install chromium
npm test
```

| Comando               | O que faz                      |
| --------------------- | ------------------------------ |
| `npm run test:smoke`  | Roda só os testes `@smoke`     |
| `npm run test:report` | Abre o último relatório        |
| `npm run lint`        | ESLint e verificação dos tipos |

Para rodar sem depender do site público:

```bash
docker run -d -p 8080:8080 parasoft/parabank
BASE_URL=http://localhost:8080 npm test
```

## Decisões técnicas

- **Um usuário por teste.** A fixture `usuario` cadastra e loga um usuário novo, então nenhum teste depende dos dados de outro.
- **ParaBank próprio na pipeline.** O site público bloqueia quem faz muitas requisições seguidas, então o CI sobe a imagem Docker oficial.
- **Um teste por vez.** Em paralelo, o ParaBank às vezes recusa um cadastro válido (veja abaixo).
- **Page Objects com locators e ações, testes com verificações.** As verificações usam `expect` do Playwright, que espera a tela ficar pronta.
- **Sem `networkidle` e sem pausas.** Onde a página carrega dados por AJAX, o teste espera o dado aparecer.
- **Retry só no CI (2x).** Localmente, um teste instável falha na hora, e assim é corrigido em vez de escondido.
- **A pipeline falha quando um teste falha.** O relatório é publicado mesmo assim.

## Comportamentos do ParaBank

- Com dois cadastros ao mesmo tempo, um deles pode falhar com "This username already exists", mesmo com usernames únicos.
- O cadastro não exige telefone.
- O zip code aceita qualquer texto. O CT-05 documenta isso.
- Transferir um valor vazio ou com letras mostra um erro interno genérico, sem explicar o problema.

## Estrutura

```
fixtures/   # páginas prontas e usuário logado
pages/      # page objects
tests/      # testes
utils/      # geração de dados
```
