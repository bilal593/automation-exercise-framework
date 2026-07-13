/**
 * BasePage
 *
 * Every Page Object in this framework extends this class.
 * It holds ONLY behavior that is truly generic across all pages —
 * never anything specific to a single page's business logic.
 */
class BasePage {
  /**
   * @param {import('@playwright/test').Page} page - Playwright page instance,
   * injected via our fixtures rather than created inside the class itself.
   * This makes the class testable and decoupled from how the browser context
   * was set up (important once we add authenticated fixtures later).
   */
  constructor(page) {
    this.page = page;
  }

  /**
   * Navigates to a given path relative to baseURL.
   * Using baseURL (configured centrally in playwright.config.js) means
   * no Page Object ever hardcodes "https://automationexercise.com".
   * @param {string} path - e.g. '/login', defaults to the homepage.
   */
  async navigate(path = '/') {
    await this.page.goto(path);
  }

  /**
   * Waits for the page to reach a stable network state.
   * We centralize this here rather than repeating it in every page method,
   * so if we ever need to change the wait strategy (e.g. swap 'networkidle'
   * for something more targeted), we change it in exactly one place.
   */
  async waitForPageLoad() {
    await this.page.waitForLoadState('domcontentloaded');
  }

  /**
   * Returns the current page title. Useful as a lightweight sanity check
   * in tests without coupling assertions into the page object itself.
   */
  async getTitle() {
    return this.page.title();
  }

  /**
   * Returns the current URL. Common use: asserting navigation happened
   * after an action, without each page re-implementing this.
   */
  getCurrentUrl() {
    return this.page.url();
  }

  /**
   * Scrolls a given locator into view. Occasionally necessary on this site
   * for elements below sticky headers/banners that Playwright's auto-wait
   * doesn't automatically resolve.
   * @param {import('@playwright/test').Locator} locator
   */
  async scrollIntoView(locator) {
    await locator.scrollIntoViewIfNeeded();
  }
}

module.exports = { BasePage };