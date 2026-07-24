const { test, expect } = require('../../../src/fixtures/page.fixture');
const env = require('../../../src/utils/env');
test('Fill payment form and confirm order palcement', async({loginPage,productsPage,cartPage,checkoutPage,paymentPage}) => {
    await loginPage.openLoginPage();
    await loginPage.login(env.testUserEmail, env.testUserPassword);
    await productsPage.openProductsPage();
    await productsPage.addProductsToCardByIndex(0);
    await productsPage.goToCartFromModal();
    await cartPage.proceedToCheckout();
    await checkoutPage.addOrderComments('test order comments');
    await checkoutPage.placeOrder();
    await paymentPage.enterCardDetails('testname','testcard','123','12','2027');
    await expect(paymentPage.orderPlacedSuccessfullyMessage).toBeVisible();
})
test.only('Test Case 24: Download Invoice after purchase order', async({loginPage,productsPage,cartPage,checkoutPage,paymentPage}) => {
    await loginPage.openLoginPage();
    await loginPage.login(env.testUserEmail, env.testUserPassword);
    await productsPage.openProductsPage();
    await productsPage.addProductsToCardByIndex(0);
    await productsPage.goToCartFromModal();
    await cartPage.proceedToCheckout();
    await checkoutPage.addOrderComments('test order comments');
    await checkoutPage.placeOrder();
    await paymentPage.enterCardDetails('testname','testcard','123','12','2027');
    const download = await paymentPage.downloadInvoice();
    expect(download.suggestedFilename()).toContain('.txt');
});