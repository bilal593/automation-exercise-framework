const { test, expect } = require('../../../src/fixtures/page.fixture');

test('Test Case 8: Verify All Products and product detail page', async ({productsPage})  => {
expect(await productsPage.isAllProdcutsTitleVisible()).toBe(true);
await productsPage.openFirstProduct();
    expect(await productsPage.isDetailsPageVisible()).toBe(true);
});
test.only('Test Case 9: Search Product', async({productsPage})=>{
    await productsPage.searchProducts('Dress');
    expect (await productsPage.isSearchedProductsVisible()).toBe(true);
    const totalNumberOfSearchedProducts = await productsPage.searchedProductsCount();
    expect(totalNumberOfSearchedProducts).toBeGreaterThan(0);
});
