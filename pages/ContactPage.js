export class ContactPage {
  constructor(page) {
    this.page = page;
    this.nameInput = page.locator('#name');
    this.emailInput = page.locator('#email');
    this.messageInput = page.locator('#message');
    this.submitButton = page.locator('button[type="submit"]');
    this.errorMessage = page.locator('.error'); // assuming form shows error class
  }

  async open() {
    await this.page.goto('https://sweetshop.netlify.app/contact');
  }

  async submitForm(name, email, message) {
    await this.nameInput.fill(name);
    await this.emailInput.fill(email);
    await this.messageInput.fill(message);
    await this.submitButton.click();
  }

  async submitEmptyForm() {
    await this.submitButton.click();
  }
}
