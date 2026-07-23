const { BasePage } = require('./base.page');
const { HeaderComponent } = require('../components/header.component');

class CartPage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);
    this.header = new HeaderComponent(page);
    //locators
    this.cartRows = page.locator('#cart_info_table tbody tr');
     this.cartIsEmpty = page.getByText('Cart is empty!');
     this.checkoutBtn = page.getByText('Proceed To Checkout');

    }
    //methods
    async openCartPage(){
    await this.navigate('/view_cart');
    await this.waitForPageLoad();
    }
    async cartRowsCount(){
        return await this.cartRows.count();
    }
    async getProductNameInRow(index){
        const row = this.cartRows.nth(index);
        return row.locator('.cart_description h4 a').innerText();
    }
    async getProductPriceInRow(index){
        const row = this.cartRows.nth(index);
        return row.locator('.cart_price p').innerText();
    } 
    async getProductQuantityInRow(index){
        const row = this.cartRows.nth(index);
        return row.locator('.cart_quantity button').innerText();
    }
    async getProductTotalInRow(index){
        const row = this.cartRows.nth(index);
        return row.locator('.cart_total p').innerText();
    }
    async removeProductInRow(index){
        const row = this.cartRows.nth(index);
        await row.locator('.cart_quantity_delete').click();
    }
    async isCartEmpty(){
        return await this.cartIsEmpty.isVisible();
    }
    async proceedToCheckout(){
        await this.checkoutBtn.click();
    }
}
module.exports = { CartPage };