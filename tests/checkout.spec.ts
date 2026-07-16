import { test, expect } from '../fixtures/baseFixtures';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import testData from '../data/testData.json';
import { logger } from '../utils/logger';

test.describe('Checkout Flow', () => {

  test('complete checkout - full purchase flow', async ({ authenticatedPage }) => {
    const productsPage = new ProductsPage(authenticatedPage);
    const cartPage = new CartPage(authenticatedPage);
    const checkoutPage = new CheckoutPage(authenticatedPage);

    logger.step('Adding product to cart');
    await productsPage.goto();
    await productsPage.openProduct(testData.productsToAddToCart[0]);
    await productsPage.addOpenProductToCart();

    logger.step('Proceeding to checkout');
    await cartPage.goToCart();
    await cartPage.openPlaceOrder();
    await checkoutPage.fillCheckoutForm(testData.checkoutDetails);

    logger.step('Submitting purchase');
    const confirmationText = await checkoutPage.submitPurchase();

    expect(confirmationText.toLowerCase()).toContain('thank you');

    await authenticatedPage.screenshot({ path: 'test-results/checkout-confirmation.png' });
  });

  for (const invalidCase of testData.invalidCheckoutCases) {
    test(`checkout fails - ${invalidCase.case}`, async ({ authenticatedPage }) => {
      const productsPage = new ProductsPage(authenticatedPage);
      const cartPage = new CartPage(authenticatedPage);
      const checkoutPage = new CheckoutPage(authenticatedPage);

      await productsPage.goto();
      await productsPage.openProduct(testData.productsToAddToCart[0]);
      await productsPage.addOpenProductToCart();

      await cartPage.goToCart();
      await cartPage.openPlaceOrder();
      await checkoutPage.fillCheckoutForm(invalidCase);

      await checkoutPage.purchaseButton.click();
      const confirmation = authenticatedPage.locator('.sweet-alert h2');
      const didSucceed = await confirmation.isVisible().catch(() => false);
      expect(didSucceed, `Checkout should fail for case: ${invalidCase.case}`).toBeFalsy();
    });
  }

});