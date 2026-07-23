const { BasePage } = require('./base.page');
const { HeaderComponent } = require('../components/header.component');

class CheckoutPage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);
    this.header = new HeaderComponent(page);
    //locators
    this.commentsBoxOnCheckout = page.locator('[name="message"]');
    this.placeOrderBtn = page.getByText('Place Order');

    }
    //methods
    async addOrderComments(comments){
        await this.commentsBoxOnCheckout.fill(comments);
    }
    async placeOrder(){
        await this.placeOrderBtn.click();
    }
}
    module.exports = { CheckoutPage };