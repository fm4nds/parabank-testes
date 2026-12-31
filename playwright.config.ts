import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  // Dois cadastros simultâneos fazem o ParaBank recusar um deles ("username already exists"),
  // e o site público bloqueia quem faz muitas requisições seguidas.
  workers: 1,
  reporter: process.env.CI ? [['html'], ['github']] : 'html',
  timeout: 60000,
  use: {
    baseURL: process.env.BASE_URL ?? 'https://parabank.parasoft.com',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },
  expect: {
    timeout: 15000,
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
