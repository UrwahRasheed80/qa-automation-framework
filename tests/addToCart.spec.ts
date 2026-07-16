import { test } from '../fixtures/baseFixtures';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';
import testData from '../data/testData.json';
import { logger } from '../utils/logger';

test.describe('Add to Cart', () => {

  for (const productName of testData.productsToAddToCart) {
    test(`add "${productName}" to cart`, async ({ authenticatedPage }) => {
      logger.step(`Adding product to cart: ${productName}`);
      const productsPage = new ProductsPage(authenticatedPage);
      const cartPage = new CartPage(authenticatedPage);

      await productsPage.goto();
      await productsPage.openProduct(productName);
      await productsPage.addOpenProductToCart();

      await cartPage.goToCart();
      await cartPage.expectItemInCart(productName);
    });
  }

});

test.describe('Remove Product', () => {

  test('remove a product from the cart', async ({ authenticatedPage }) => {
    const productsPage = new ProductsPage(authenticatedPage);
    const cartPage = new CartPage(authenticatedPage);

    logger.step('Adding a product before removing it');
    await productsPage.goto();
    await productsPage.openProduct(testData.productsToAddToCart[0]);
    await productsPage.addOpenProductToCart();

    await cartPage.goToCart();
    const rowCountBefore = await cartPage.cartRows.count();

    logger.step('Removing the product');
    await cartPage.removeFirstItem();

    const rowCountAfter = await cartPage.cartRows.count();
    if (rowCountAfter !== rowCountBefore - 1) {
      throw new Error(`Expected cart to shrink by 1, but went from ${rowCountBefore} to ${rowCountAfter}`);
    }
  });

});