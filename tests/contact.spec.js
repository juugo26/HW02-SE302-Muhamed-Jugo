import { test, expect } from '@playwright/test';
import { ContactPage } from '../pages/ContactPage';

test.describe('Contact Form Tests', () => {
  test('Submit contact form with valid data', async ({ page }) => {
    const contact = new ContactPage(page);
    await contact.open();
    await contact.submitForm('John Doe', 'john@test.com', 'Hello, this is a test.');
    // Optional: check for confirmation message
    await expect(page.locator('.success')).toBeVisible();
  });

  test('Submit contact form with empty fields (negative)', async ({ page }) => {
    const contact = new ContactPage(page);
    await contact.open();
    await contact.submitEmptyForm();
    await expect(contact.errorMessage).toBeVisible();
  });
});
