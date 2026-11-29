const { test, expect } = require('../../fixtures/fixtures');
const usersData = require('../../test-data/users.json');

const VALID_EMAIL = process.env.TEST_USER_EMAIL;
const VALID_PASSWORD = process.env.TEST_USER_PASSWORD;

if (!VALID_EMAIL || !VALID_PASSWORD) {
  throw new Error(
    'Missing TEST_USER_EMAIL or TEST_USER_PASSWORD environment variables. Configure .env before running login tests.'
  );
}

/**
 * Verify header reflects an authenticated user session.
 * @param {import('../../pages/LoginPage').LoginPage} loginPage
 */
async function assertAuthenticated(loginPage) {
  await expect(loginPage.userMenuButton).toBeVisible();
  await expect(loginPage.savedNavLink).toBeVisible();
  await expect(loginPage.loginNavButton).toBeHidden();
}

/**
 * Verify header reflects an unauthenticated visitor.
 * @param {import('../../pages/LoginPage').LoginPage} loginPage
 */
async function assertUnauthenticated(loginPage) {
  await expect(loginPage.loginNavButton).toBeVisible();
  await expect(loginPage.userMenuButton).toBeHidden();
}

test.describe('Login Regression Suite', () => {
  test('TC_LOGIN_01 [P0][Positive] - valid credentials authenticate user and redirect to home', async ({
    page,
    loginPage,
  }) => {
    await loginPage.goto();
    await loginPage.login(VALID_EMAIL, VALID_PASSWORD);

    await expect(page).toHaveURL(/\/$/);
    await assertAuthenticated(loginPage);

    await loginPage.openUserMenu();
    await expect(loginPage.signedInUserEmail(VALID_EMAIL)).toBeVisible();
  });

  test('TC_LOGIN_02 [P0][Negative] - valid email with wrong password shows error and blocks login', async ({
    page,
    loginPage,
  }) => {
    await loginPage.goto();
    await loginPage.login(VALID_EMAIL, usersData.invalidCredentials.wrongPassword);

    await expect(loginPage.errorToast).toBeVisible();
    await expect(loginPage.errorToast).toContainText(usersData.messages.invalidPasswordError);
    await expect(page).toHaveURL(/\/login$/);
    await assertUnauthenticated(loginPage);
  });

  test('TC_LOGIN_03 [P1][Negative] - unregistered email shows user-not-found error', async ({
    page,
    loginPage,
  }) => {
    await loginPage.goto();
    await loginPage.login(
      usersData.invalidCredentials.unregisteredEmail,
      usersData.invalidCredentials.fallbackPassword
    );

    await expect(loginPage.errorToast).toBeVisible();
    await expect(loginPage.errorToast).toContainText(usersData.messages.userNotFoundError);
    await expect(page).toHaveURL(/\/login$/);
    await assertUnauthenticated(loginPage);
  });

  test('TC_LOGIN_04 [P1][Validation] - empty form submission shows required validation alerts', async ({
    page,
    loginPage,
  }) => {
    await loginPage.goto();
    await loginPage.submit();

    await expect(page).toHaveURL(/\/login$/);
    await expect(loginPage.emailInput).toHaveAttribute('aria-invalid', 'true');
    await expect(loginPage.passwordInput).toHaveAttribute('aria-invalid', 'true');
    await expect(loginPage.validationAlerts).toHaveText([
      usersData.messages.invalidEmail,
      usersData.messages.passwordRequired,
    ]);
  });

  test('TC_LOGIN_05 [P1][Validation] - malformed email shows email format validation alert', async ({
    page,
    loginPage,
  }) => {
    await loginPage.goto();
    await loginPage.login(
      usersData.validation.malformedEmail,
      usersData.validation.samplePassword
    );

    await expect(page).toHaveURL(/\/login$/);
    await expect(loginPage.emailInput).toHaveAttribute('aria-invalid', 'true');
    await expect(loginPage.passwordInput).toHaveAttribute('aria-invalid', 'false');
    await expect(loginPage.validationAlerts).toHaveText([usersData.messages.invalidEmail]);
  });

  test('TC_LOGIN_06 [P0][Session] - authenticated session persists across page reload', async ({
    page,
    loginPage,
  }) => {
    await loginPage.goto();
    await loginPage.loginAndWaitForAuth(VALID_EMAIL, VALID_PASSWORD);
    await expect(page).toHaveURL(/\/$/);

    await page.reload();

    await assertAuthenticated(loginPage);
  });

  test('TC_LOGIN_07 [P0][Session] - sign out terminates session and persists logged-out state on reload', async ({
    page,
    loginPage,
  }) => {
    await loginPage.goto();
    await loginPage.loginAndWaitForAuth(VALID_EMAIL, VALID_PASSWORD);
    await expect(page).toHaveURL(/\/$/);

    await loginPage.logout();
    await assertUnauthenticated(loginPage);

    await page.reload();
    await assertUnauthenticated(loginPage);
  });

  test('TC_LOGIN_08 [P1][Session] - unauthenticated access to protected route redirects to login', async ({
    page,
    loginPage,
  }) => {
    await page.goto(usersData.routes.protected);

    await expect(page).toHaveURL(/\/login\?redirect=/);
    await expect(loginPage.emailInput).toBeVisible();
    await expect(loginPage.signInButton).toBeVisible();
    await assertUnauthenticated(loginPage);
  });
});
