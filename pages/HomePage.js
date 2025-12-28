export class HomePage {
  constructor(page) {
    this.page = page;
    this.productsLink = page.locator('text=Products');
    this.aboutLink = page.locator('text=About');
    this.contactLink = page.locator('text=Contact');
  }

  async open() {
    await this.page.goto('https://sweetshop.netlify.app/');
  }

  async goToProducts() {
    await this.productsLink.click();
  }

  async goToAbout() {
    await this.aboutLink.click();
  }

  async goToContact() {
    await this.contactLink.click();
  }
}
