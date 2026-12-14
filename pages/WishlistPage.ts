import { expect, type Page, type Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class WishlistPage extends BasePage {
	constructor(page: Page) {
		super(page);
	}
	
	async addProductToWishlist(productName: string): Promise<void> {
		// Navigate to Books category
		await this.page.getByRole('link', {
			name: 'Books',
			exact: true,
		}).first().click();

		// Open the selected product
		await this.page.getByRole('link', {
			name: productName,
			exact: true,
		}).click();

		// Add product to wishlist
		const addToWishlistResponse = this.page.waitForResponse(
			response =>
				response.request().method() === 'POST' &&
				response.url().includes('/addproducttocart/details/')
		);

		await this.page.getByRole('button', {
			name: 'Add to wishlist',
		}).click();

		const response = await addToWishlistResponse;
		expect(response.ok()).toBeTruthy();

		const responseBody: unknown = await response.json();
		expect(responseBody).toMatchObject({ success: true });

		await expect(
			this.page.locator('.bar-notification.success')
		).toContainText('The product has been added');

		// Navigate to wishlist and verify this specific product
		await this.navigate();

		await expect(
			this.getProductRow(productName)
		).toBeVisible();
	}
	
	async navigate(): Promise<void> {
		await this.navigateTo('/wishlist');
	}
	
	getProductRow(productName: string): Locator {
		return this.page.getByRole('row', {
			name: new RegExp(productName),
		});
	}
	
	async selectProductForCart(productName: string): Promise<void> {
		const productRow = this.getProductRow(productName);
		
		await productRow.locator('input[name="addtocart"]').check();
	}
	
	async moveSelectedProductsToCart(): Promise<void> {
		await this.page.getByRole('button', {
			name: 'Add to cart',
		}).click();
	}
	async updateProductQuantity(
		productName: string,
		quantity: number
	): Promise<void> {
		const productRow = this.getProductRow(productName);
		
		await productRow
		.locator('input[name^="itemquantity"]')
		.fill(String(quantity));
		
		await this.page
		.getByRole('button', { name: 'Update wishlist' })
		.click();
	}
}
