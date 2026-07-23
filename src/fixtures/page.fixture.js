const base = require('@playwright/test');
const { HomePage } = require('../pages/home.page');
const { LoginPage } = require('../pages/login.page');
const { SignUpPage } = require('../pages/signup.page');
const { ContactUsPage } = require('../pages/contactus.page');
const { ProductsPage } = require('../pages/products.page');
const {CartPage} = require('../pages/cart.page');
const { CheckoutPage } = require('../pages/checkout.page');
const { PaymentPage } = require('../pages/payment.page');

/**
 * Extends Playwright's base `test` with our own fixtures.
 * Each fixture below auto-creates the relevant Page Object AND performs
 * whatever setup (like navigation) every test using it would otherwise
 * have to repeat manually.
 */
exports.test = base.test.extend({
  homePage: async ({ page }, use) => {
    const homePage = new HomePage(page);
    await homePage.open();
    await use(homePage);
  },

  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
  //  await loginPage.openLoginPage();
    await use(loginPage);
  },

  signUpPage: async ({ page }, use) => {
    // No navigation here — remember, SignupPage is only ever reached
    // via LoginPage.initiateSignUp(), so there's nothing to set up yet.
    const signUpPage = new SignUpPage(page);
    await use(signUpPage);
  },

  contactUsPage: async ({ page }, use) => {
    const contactUsPage = new ContactUsPage(page);
    await contactUsPage.openContactPage();
    await use(contactUsPage);
  },

  productsPage: async ({ page }, use) => {
    const productsPage = new ProductsPage(page);
   // await productsPage.openProductsPage();
    await use(productsPage);
  },

  cartPage: async ({ page }, use) => {
    const cartPage = new CartPage(page);
    await use(cartPage);
  },

  checkoutPage: async ({ page }, use) => {
    const checkoutPage = new CheckoutPage(page);
    await use(checkoutPage);
  },
  paymentPage: async ({ page }, use) => {
    const paymentPage = new PaymentPage(page);
    await use(paymentPage);
  },
});

exports.expect = base.expect;