# ParaBank E2E tests

End-to-end tests for [ParaBank](https://parabank.parasoft.com), a demo bank, written with Playwright and TypeScript. Each test that needs a user registers its own, and CI runs against its own copy of the bank in Docker.

**[See the latest report](https://fm4nds.github.io/parabank-e2e-tests/)**, published by GitHub Actions after each run on `main`.

## What is covered

| Area         | Scenarios                                                                             |
| ------------ | ------------------------------------------------------------------------------------- |
| Registration | Success, required fields, passwords that do not match, repeated username, zip formats |
| Login        | Success, wrong password, unknown user, empty fields                                   |
| Accounts     | Opening Savings and Checking accounts, new account in the overview                    |
| Transfers    | Transfer between accounts, checking amount, source and destination; invalid amounts   |

## Running

```bash
npm install
npx playwright install chromium
npm test
```

| Command               | What it does                   |
| --------------------- | ------------------------------ |
| `npm run test:smoke`  | Runs only the `@smoke` tests   |
| `npm run test:report` | Opens the last report          |
| `npm run lint`        | Runs ESLint and the type check |

To run without the public site:

```bash
docker run -d -p 8080:8080 parasoft/parabank
BASE_URL=http://localhost:8080 npm test
```

## Decisions

- **One user per test.** The `user` fixture registers and logs in a new user, so no test depends on data from another.
- **Its own ParaBank in the pipeline.** The public site blocks clients that send many requests in a row, so CI starts the official Docker image.
- **One test at a time.** In parallel, ParaBank sometimes rejects a valid registration (see below).
- **Page objects hold locators and actions, tests hold assertions.** Assertions use Playwright's `expect`, which waits for the screen to be ready.
- **No `networkidle` and no fixed waits.** Where the page loads data over AJAX, the test waits for the data to appear.
- **Retries only in CI (2x).** Locally, a flaky test fails right away, so it gets fixed instead of hidden.
- **The pipeline fails when a test fails.** The report is published anyway.

## ParaBank behaviours found

- When two users register at the same time, one can fail with "This username already exists", even if both usernames are unique.
- Registration does not require a phone number.
- The zip code accepts any text. TC-05 documents this.
- Transferring an empty amount or letters shows a generic internal error that does not explain the problem.

## Structure

```
fixtures/   # pages ready to use and a logged-in user
pages/      # page objects
tests/      # tests
utils/      # test data generation
```

---

Made by [Amanda Lima](https://fm4nds.github.io/en/), Senior QA Engineer.
