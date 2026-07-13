const { BasePage } = require('./base.page');
const { HeaderComponent } = require('../components/header.component');

class ProductsPage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);
    this.header = new HeaderComponent(page);
  
  
    // All Products Page locators
    this.allProductsTitle = page.getByRole('heading', { name: 'All Products' });
    this.viewProductFirst = page.getByRole('link', { name: 'View Product' }).first();
    //Single Product page details
    this.productCategory = page.getByText('Category:');
    this.productPrice = page.getByText('Rs.');
    this.productAvailability = page.getByText('Availability:');
    this.productCondition = page.getByText('Condition:');
    this.productBrand = page.getByText('Brand:');
}

async openProductsPage(){
    await this.navigate('/products');
    await this.waitForPageLoad();
}
async isAllProdcutsTitleVisible(){
    return this.allProductsTitle.isVisible();
}
async openFirstProduct(){
    await this.viewProductFirst.click();
}
async isDetailsPageVisible(){
    const isCategoryVisible = await this.productCategory.isVisible();
    const isPriceVisible = await this.productPrice.isVisible();
    const isAvailabilityVisible = await this.productAvailability.isVisible();
    const isConditionVisible = await this.productCondition.isVisible();
    const isBrandVisible = await this.productBrand.isVisible();
    return isCategoryVisible && isPriceVisible && isAvailabilityVisible && isConditionVisible && isBrandVisible;
}

}
module.exports = { ProductsPage };