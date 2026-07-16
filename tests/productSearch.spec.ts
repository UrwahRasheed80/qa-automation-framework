import { test } from '@playwright/test';
import { ProductsPage } from '../pages/ProductsPage';
import testData from '../data/testData.json';
import { logger } from '../utils/logger';

test.describe('Product Search & Filters', () => {

  for (const category of testData.productCategories) {
    test(`filtering by category shows products - ${category}`, async ({ page }) => {
      logger.step(`Filtering by category: ${category}`);
      const productsPage = new ProductsPage(page);
      await productsPage.goto();
      await productsPage.filterByCategory(category);
      await productsPage.expectProductsVisible();
    });
  }

});