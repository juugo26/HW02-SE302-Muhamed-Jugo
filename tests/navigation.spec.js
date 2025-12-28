import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test.describe('Navigation Tests', () => {
  test('Home page loads correctly', async ({ page }) => {
    const home = new HomePage(page);
    await home.open();
    await expect(page).toHaveURL(/sweetshop/);
  });

  test('Navigate to Products page', async ({ page }) => {
    const home = new HomePage(page);
    await home.open();
    await home.goToProducts();
    await expect(page).toHaveURL(/products/);
  });

  test('Navigate to Contact page', async ({ page }) => {
    const home = new HomePage(page);
    await home.open();
    await home.goToContact();
    await expect(page).toHaveURL(/contact/);
  });
});
