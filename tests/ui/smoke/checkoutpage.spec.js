const { test, expect } = require('../../../src/fixtures/page.fixture');
const env = require('../../../src/utils/env');
test('Prceed to Checkout Page add comment and place order', async({productsPage,cartPage,checkoutPage,loginPage}) => {
    await loginPage.openLoginPage();
    await loginPage.login(env.testUserEmail, env.testUserPassword);
    await productsPage.openProductsPage();
    await productsPage.addProductsToCardByIndex(0);
    await productsPage.goToCartFromModal();
    await cartPage.proceedToCheckout();
    await checkoutPage.addOrderComments('test order comments');
    await checkoutPage.placeOrder();
});