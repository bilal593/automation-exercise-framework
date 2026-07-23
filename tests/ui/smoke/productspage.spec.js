const { test, expect } = require('../../../src/fixtures/page.fixture');

test('Test Case 8: Verify All Products and product detail page', async ({productsPage})  => {
    await productsPage.openProductsPage();
    expect(await productsPage.isAllProdcutsTitleVisible()).toBe(true);
    await productsPage.openFirstProduct();
    expect(await productsPage.isDetailsPageVisible()).toBe(true);
});
test('Test Case 9: Search Product', async({productsPage})=>{
    await productsPage.openProductsPage();
    await productsPage.searchProducts('Dress');
    expect (await productsPage.isSearchedProductsVisible()).toBe(true);
    const totalNumberOfSearchedProducts = await productsPage.searchedProductsCount();
    expect(totalNumberOfSearchedProducts).toBeGreaterThan(0);
});
test('Test Case 12: Add Products in Cart', async({productsPage})=>{
    await productsPage.openProductsPage();
    await productsPage.addProductsToCardByIndex(1);
    await productsPage.clickContinueShopping();
    await productsPage.addProductsToCardByIndex(2);
    await productsPage.goToCartFromModal();
});
test('Test Case 21: Add review on product', async ({productsPage})  => {
    await productsPage.openProductsPage();
    await productsPage.openFirstProduct();
    expect(await productsPage.isDetailsPageVisible()).toBe(true);
    await productsPage.fillSubmitReviewForm('testname','testemail@yopmail.com','test review');
    expect(await productsPage.isReviewSubmitted()).toBe(true);
});
