const { BasePage } = require('./base.page');
const { HeaderComponent } = require('../components/header.component');

/**
 * HomePage
 *
 * Represents automationexercise.com's landing page (path: '/').
 * Composes HeaderComponent rather than duplicating nav locators/actions here —
 * this class only holds what's unique to the homepage itself.
 */
class HomePage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);
    this.header = new HeaderComponent(page);

    // Homepage-specific locators only.
    this.featuresItemsHeading = page.getByText('Features Items');
  }

  /** Navigates directly to the homepage. */
  async open() {
    await this.navigate('/');
    await this.waitForPageLoad();
  }

  /**
   * Confirms the product listing section has rendered.
   * Returns a boolean rather than asserting — test decides what to do with it.
   */
  async isFeaturesSectionVisible() {
    return this.featuresItemsHeading.isVisible();
  }
}

module.exports = { HomePage };