const { test, expect } = require('@playwright/test');
const { HomePage } = require('../../../src/pages/home.page');

test.describe('Homepage @smoke', () => {
  test('homepage loads and displays the features section', async ({ page }) => {
    const homePage = new HomePage(page);

    await homePage.open();

    const title = await homePage.getTitle();
    expect(title).toContain('Automation Exercise');

    const isFeaturesVisible = await homePage.isFeaturesSectionVisible();
    expect(isFeaturesVisible).toBe(true);
  });
});