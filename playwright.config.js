require('dotenv').config();
const { defineConfig, devices } = require('@playwright/test');

const hasTestCredentials = Boolean(
  process.env.TEST_USER_EMAIL && process.env.TEST_USER_PASSWORD
);

module.exports = defineConfig({
  testDir: './tests',
  timeout: 30000,
  retries: process.env.CI ? 2 : 0,
  reporter: [['html'], ['list']],
  use: {
    baseURL: process.env.BASE_URL || 'https://riyahala.netlify.app',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: hasTestCredentials
    ? [
        { name: 'setup', testMatch: /auth\.setup\.js/ },
        {
          name: 'chromium',
          use: { ...devices['Desktop Chrome'], storageState: '.auth/user.json' },
          dependencies: ['setup'],
          testIgnore: /auth\/.*/, // auth tests run logged-out
        },
        {
          name: 'chromium-no-auth',
          use: { ...devices['Desktop Chrome'] },
          testMatch: /auth\/.*\.spec\.js|smoke\.spec\.js/,
        },
      ]
    : [
        {
          name: 'chromium-no-auth',
          use: { ...devices['Desktop Chrome'] },
          testMatch: /auth\/register\.spec\.js|smoke\.spec\.js/,
        },
      ],
});