const { test: setup, expect } = require('@playwright/test');

setup('authenticate', async ({ page }) => {
  await page.goto('/login');
  await page.getByLabel(/email/i).fill(process.env.TEST_USER_EMAIL);
  await page.getByLabel(/password/i).fill(process.env.TEST_USER_PASSWORD);
  await page.getByRole('button', { name: /login/i }).click();
  await expect(page).not.toHaveURL(/login/);
  await page.context().storageState({ path: '.auth/user.json' });
});