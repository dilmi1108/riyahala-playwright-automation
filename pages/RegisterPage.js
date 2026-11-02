class RegisterPage {
  constructor(page) {
    this.page = page;

    this.username = page.locator('input[name="username"]');
    this.email = page.locator('input[name="email"]');
    this.password = page.locator('input[name="password"]');
    this.confirmPassword = page.locator('input[name="confirmPassword"]');
    this.createAccountBtn = page.getByRole('button', { name: 'Create Account' });
    this.googleBtn = page.getByRole('button', { name: /sign up with google/i });
    this.signInLink = page.getByRole('link', { name: 'Sign in' });

    // eye icons (optional, for a show/hide password test)
    this.togglePassword = page.getByRole('button', { name: 'Toggle password visibility' });
    this.toggleConfirmPassword = page.getByRole('button', { name: 'Toggle confirm password visibility' });
  }

  async goto() {
    await this.page.goto('/register');
  }

  async register({ username, email, password, confirmPassword }) {
    await this.username.fill(username);
    await this.email.fill(email);
    await this.password.fill(password);
    await this.confirmPassword.fill(confirmPassword ?? password);
    await this.createAccountBtn.click();
  }
}
module.exports = { RegisterPage };