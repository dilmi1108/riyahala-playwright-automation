const { BasePage } = require('./BasePage');

class LoginPage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);

    // Form structure and fields (using exact matches to avoid strict-mode collisions)
    this.heading = page.getByRole('heading', { name: 'Login', exact: true });
    this.emailInput = page.getByLabel('Email Address', { exact: true });
    this.passwordInput = page.getByLabel('Password', { exact: true });
    this.togglePasswordButton = page.getByRole('button', { name: 'Toggle password visibility' });
    this.rememberMeCheckbox = page.getByLabel('Remember me', { exact: true });
    this.signInButton = page.getByRole('button', { name: 'Sign In', exact: true });
    this.googleSignInButton = page.getByRole('button', { name: 'Sign in with Google', exact: true });
    this.forgotPasswordLink = page.getByRole('link', { name: 'Forgot password?' });
    this.signUpLink = page.getByRole('link', { name: 'Sign up' });

    // Inline client-side validation alerts
    this.validationAlerts = page.locator('form [role="alert"]');
  }

  /**
   * Navigate directly to the login page and wait for the form to be interactive.
   */
  async goto() {
    await this.navigateTo('/login');
    await this.emailInput.waitFor({ state: 'visible' });
  }

  /**
   * Fill login credentials without submitting.
   * @param {string} email
   * @param {string} password
   */
  async fillCredentials(email, password) {
    if (email !== undefined) {
      await this.emailInput.fill(email);
    }
    if (password !== undefined) {
      await this.passwordInput.fill(password);
    }
  }

  /**
   * Click the Sign In button.
   */
  async submit() {
    await this.signInButton.click();
  }

  /**
   * Fill email and password, then submit the login form.
   * @param {string} email
   * @param {string} password
   */
  async login(email, password) {
    await this.fillCredentials(email, password);
    await this.submit();
  }

  /**
   * Log in and wait until the authenticated navbar state is visible.
   * @param {string} email
   * @param {string} password
   */
  async loginAndWaitForAuth(email, password) {
    await this.login(email, password);
    await this.userMenuButton.waitFor({ state: 'visible' });
  }
}

module.exports = { LoginPage };
