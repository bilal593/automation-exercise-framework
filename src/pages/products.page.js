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
    //Search products locators
    this.searchInput = page.locator('input#search_product');
    this.searchSubmit = page.locator('button#submit_search');
    this.searchProductsText = page.getByRole('heading', { name: 'Searched Products' });
    this.totalSearchedProducts = page.locator('.productinfo');
    //products cards locators
    this.productsCards = page.locator('.product-image-wrapper');
    this.continueShoppingBtn = page.getByRole('button',{name:'Continue Shopping'});
    this.viewCartLink = page.getByRole('link',{name:'View Cart'});
    //review box locators
    this.reviewFormName = page.getByPlaceholder('Your Name');
    this.reviewFormEmail = page.locator('#email');
    this.reviewFormTextBox = page.getByPlaceholder('Add Review Here!');
    this.reviewFormSubmitBtn = page.getByText('Submit');
    this.formSubmittedMessage = page.getByText('Thank you for your review.');

}
async fillSubmitReviewForm(name,email,reviewText){
    await this.reviewFormName.fill(name);
    await this.reviewFormEmail.fill(email);
    await this.reviewFormTextBox.fill(reviewText);
    await this.reviewFormSubmitBtn.click();
}
async isReviewSubmitted(){
    return this.formSubmittedMessage.isVisible();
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

//Search products
async searchProducts(productKeyword){
    await this.searchInput.fill(productKeyword);
    await this.searchSubmit.click();
}

async isSearchedProductsVisible(){
    return this.searchProductsText.isVisible();
}
async searchedProductsCount(){
    return this.totalSearchedProducts.count();

}
//Add Products to cart
async addProductsToCardByIndex(index){
    const card = this.productsCards.nth(index);
    await card.hover();
    await card.getByText('Add to cart').first().click();
}

async clickContinueShopping(){
    await this.continueShoppingBtn.click();
}

async goToCartFromModal(){
    await this.viewCartLink.click();
}

}
module.exports = { ProductsPage };