class BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;

    // Shared header / authentication state locators
    this.loginNavButton = page.getByRole('button', { name: 'Login', exact: true });
    this.savedNavLink = page.getByRole('link', { name: 'Saved', exact: true });
    this.userMenuButton = page.getByRole('button', { name: 'User menu' });
    this.signOutMenuButton = page.getByRole('button', { name: 'Sign Out', exact: true });

    // Sign-out confirmation dialog
    this.signOutDialog = page.getByRole('alertdialog');
    this.confirmSignOutButton = this.signOutDialog.getByRole('button', { name: 'Sign Out', exact: true });
    this.cancelSignOutButton = this.signOutDialog.getByRole('button', { name: 'Cancel', exact: true });

    // Global toast notifications (Sonner)
    this.errorToast = page.locator('[data-sonner-toast][data-type="error"]');
  }

  /**
   * Navigate to a relative or absolute route.
   * @param {string} path
   */
  async navigateTo(path) {
    await this.page.goto(path);
  }

  /**
   * Open the authenticated user dropdown menu.
   */
  async openUserMenu() {
    await this.userMenuButton.click();
  }

  /**
   * Locate the signed-in user email inside the desktop navigation dropdown.
   * @param {string} email
   */
  signedInUserEmail(email) {
    return this.page.getByRole('navigation').getByText(email, { exact: true });
  }

  /**
   * Perform full logout through the user menu and confirmation dialog.
   */
  async logout() {
    await this.openUserMenu();
    await this.signOutMenuButton.click();
    await this.signOutDialog.waitFor({ state: 'visible' });
    await this.confirmSignOutButton.click();
  }
}

module.exports = { BasePage };
