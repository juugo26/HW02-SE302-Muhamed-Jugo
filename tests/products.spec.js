import { test, expect } from '@playwright/test';
import { ProductsPage } from '../pages/ProductsPage';

test.describe('Products Tests', () => {
  test('Products are displayed', async ({ page }) => {
    const products = new ProductsPage(page);
    await products.open();
    const count = await products.getProductCount();
    expect(count).toBeGreaterThan(0);
  });

  test('Add first product to cart', async ({ page }) => {
    const products = new ProductsPage(page);
    await products.open();
    await products.addFirstProductToCart();
    // Optional: assert cart icon updated
    await expect(page.locator('.cart-count')).toBeVisible();
  });
});
