import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  // When two users register at the same time, ParaBank may reject one ("username already exists"),
  // and the public site blocks clients that send many requests in a row.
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
