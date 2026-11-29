const { BasePage } = require('./BasePage');

class HomePage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);
    this.heroHeading = page.getByRole('heading', { name: /find your dream vehicle/i });
  }

  /**
   * Navigate to the application home page.
   */
  async goto() {
    await this.navigateTo('/');
  }

  /**
   * Navigate to the login page via the navbar Login button.
   */
  async openLogin() {
    await this.loginNavButton.click();
  }
}

module.exports = { HomePage };
