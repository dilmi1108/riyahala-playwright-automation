const { test, expect } = require('@playwright/test');

test('home page loads with categories', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: /find your dream vehicle/i })).toBeVisible();
  await expect(page.getByRole('link', { name: /cars/i })).toBeVisible();
});