const { test, expect } = require('../../fixtures/fixtures');
const { newUser } = require('../../utils/dataGenerator');

test.describe('Registration', () => {
  test.beforeEach(async ({ registerPage }) => {
    await registerPage.goto();
  });

  test('TC_REG_01 - page shows all registration fields', async ({ registerPage }) => {
    await expect(registerPage.username).toBeVisible();
    await expect(registerPage.email).toBeVisible();
    await expect(registerPage.password).toBeVisible();
    await expect(registerPage.confirmPassword).toBeVisible();
    await expect(registerPage.createAccountBtn).toBeEnabled();
    await expect(registerPage.googleBtn).toBeVisible();
  });

  test('TC_REG_02 - register with valid details', async ({ page, registerPage }) => {
    await registerPage.register(newUser());
    // Adjust after you see where the app redirects (home, login, or my-ads)
     await expect(page).not.toHaveURL(/\/register/, { timeout: 30000 });
  });

  test('TC_REG_03 - empty form does not submit', async ({ page, registerPage }) => {
    await registerPage.createAccountBtn.click();
    await expect(page).toHaveURL(/\/register/);
  });

  test('TC_REG_04 - password and confirm password mismatch', async ({ page, registerPage }) => {
    const user = newUser();
    await registerPage.register({ ...user, confirmPassword: 'Different@123' });
    await expect(page).toHaveURL(/\/register/);
  });

  test('TC_REG_05 - invalid email format', async ({ page, registerPage }) => {
    await registerPage.register({ ...newUser(), email: 'invalid-email' });
    await expect(page).toHaveURL(/\/register/);
  });

  test('TC_REG_06 - Sign in link goes to login page', async ({ page, registerPage }) => {
    await registerPage.signInLink.click();
    await expect(page).toHaveURL(/\/login/);
  });
});