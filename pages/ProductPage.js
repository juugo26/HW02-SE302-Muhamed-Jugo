export class ProductsPage {
  constructor(page) {
    this.page = page;
    this.addToCartButton = page.locator('text=Add to Cart').first();
    this.productCards = page.locator('.product-card');
  }

  async open() {
    await this.page.goto('https://sweetshop.netlify.app/products');
  }

  async addFirstProductToCart() {
    await this.addToCartButton.click();
  }

  async getProductCount() {
    return await this.productCards.count();
  }
}
