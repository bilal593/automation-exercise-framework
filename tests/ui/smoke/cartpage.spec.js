const { test, expect } = require('../../../src/fixtures/page.fixture');
test('Test Case 12-A: Add Products and verify in cart page', async ({productsPage, cartPage})  => {
    await productsPage.openProductsPage();
    await productsPage.addProductsToCardByIndex(0);
    await productsPage.clickContinueShopping();
    await productsPage.addProductsToCardByIndex(1);
    await productsPage.goToCartFromModal();
    
    const rowCount = await cartPage.cartRowsCount();
    expect(rowCount).toBe(2);

    const firstProductName = await cartPage.getProductNameInRow(0);
    const firstProductPrice = await cartPage.getProductPriceInRow(0);
    const firstProductQuantity = await cartPage.getProductQuantityInRow(0);
    const firstProductTotal = await cartPage.getProductTotalInRow(0);

    expect(firstProductName).toBeTruthy();
    expect(firstProductPrice).toContain('Rs.');
    expect(firstProductQuantity).toBe('1');
    expect(firstProductTotal).toContain('Rs.')
});

test('Test Case 17: Remove Products From Cart', async({productsPage,cartPage})=>{
    await productsPage.openProductsPage();
    await productsPage.addProductsToCardByIndex(0);
    await productsPage.goToCartFromModal();

    await cartPage.removeProductInRow(0);
    await expect(cartPage.cartRows).toHaveCount(0);
});