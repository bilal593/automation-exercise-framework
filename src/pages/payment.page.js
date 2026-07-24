const { BasePage } = require('./base.page');
const { HeaderComponent } = require('../components/header.component');

class PaymentPage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);
    this.header = new HeaderComponent(page);
    //locators
    this.nameOnCard = page.locator('input[name="name_on_card"]');
    this.cardNumber = page.locator('input[name="card_number"]');
    this.cvcInput = page.getByPlaceholder('ex. 311');
    this.cardExpiryMonth = page.getByPlaceholder('MM');
    this.cardExpiryYear = page.getByPlaceholder('YYYY');
    this.payAndConfirmBtn = page.getByRole('button', { name: 'Pay and Confirm Order' });
    this.orderPlacedSuccessfullyMessage = page.getByText('Congratulations! Your order has been confirmed!', { exact: true });
    this.downloadInvoiceBtn = page.getByText('Download Invoice');
    }
    async enterCardDetails(name,card_number,cvc,expiry_month,expiry_year){
        await this.nameOnCard.fill(name);
        await this.cardNumber.fill(card_number);
        await this.cvcInput.fill(cvc);
        await this.cardExpiryMonth.fill(expiry_month);
        await this.cardExpiryYear.fill(expiry_year);
        await this.payAndConfirmBtn.click();
    }
    async downloadInvoice(){
        const [download] = await Promise.all([
            this.page.waitForEvent('download'),
            this.downloadInvoiceBtn.click(),
        ]);
        return download;
    }
}
module.exports = { PaymentPage };