/**
 * HeaderComponent
 *
 * Models the navigation bar that appears on every page of the site.
 * This is NOT a Page Object — it's a reusable fragment that Page Objects
 * compose into themselves (see how HomePage uses this in the next step).
 *
 * Why this matters: without this, "click Logout" or "check if logged in"
 * would be copy-pasted into every single Page Object class.
 */
class HeaderComponent {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;

    // These are Playwright Locator objects, not stored DOM references.
    // A Locator is lazy: creating it doesn't query the DOM at all — the
    // actual lookup happens only when an action (.click(), .isVisible(), etc.)
    // is called on it. That's what keeps this safe from stale-element issues
    // even though we assign them once here in the constructor.
    this.signupLoginLink = page.getByText('Signup / Login');
    this.loggedInAsText = page.locator('a:has-text("Logged in as")');
    this.logoutLink = page.getByText('Logout');
    this.deleteAccountLink = page.getByText('Delete Account');
    this.homeLink = page.getByRole('link', { name: 'Home', exact: true });
    this.productsLink = page.getByRole('link', { name: 'Products' });
    this.cartLink = page.getByRole('link', { name: 'Cart' });
    this.contactUsLink = page.getByRole('link', { name: 'Contact us' });
  }

  /** Navigates to the login/signup page via the header link. */
  async goToLoginPage() {
    await this.signupLoginLink.click();
  }

  /** Navigates to the products listing page via the header link. */
  async goToProducts() {
    await this.productsLink.click();
  }

  /** Navigates to the cart page via the header link. */
  async goToCart() {
    await this.cartLink.click();
  }

  /** Logs the current user out via the header link. */
  async logout() {
    await this.logoutLink.click();
  }

  /**
   * Returns whether the header currently shows a logged-in state.
   * Returns a boolean rather than asserting directly — keeping this
   * component assertion-free, consistent with our Page Object convention.
   * @returns {Promise<boolean>}
   */
  async isLoggedIn() {
    return this.loggedInAsText.isVisible();
  }

  /**
   * Extracts the logged-in username from the header text
   * (site renders it as "Logged in as <username>").
   * @returns {Promise<string>}
   */
  async getLoggedInUsername() {
    const fullText = await this.loggedInAsText.innerText();
    return fullText.replace('Logged in as', '').trim();
  }
}

module.exports = { HeaderComponent };