import type { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class ShoppingCartPage extends BasePage {
	constructor(page: Page) {
		super(page);
	}

	async navigate(): Promise<void> {
		await this.navigateTo('/cart');
	}

	getProductRow(productName: string): Locator {
		return this.page.getByRole('row', {
			name: new RegExp(productName, 'i'),
		});
	}

	getCartRows(): Locator {
		return this.page.locator('table.cart tbody tr');
	}

	async getCartProductCount(): Promise<number> {
		return this.getCartRows().count();
	}

	async calculateCartSubtotal(): Promise<number> {
		return this.getCartRows().evaluateAll((rows) => {
			return rows.reduce((total, row) => {
				const priceText =
					row.querySelector('.product-unit-price')?.textContent ?? '0';

				const quantityInput =
					row.querySelector<HTMLInputElement>(
						'input[name^="itemquantity"]'
					);

				const unitPrice = Number(
					priceText.replace(/[^0-9.-]/g, '')
				);

				const quantity = Number(quantityInput?.value ?? 1);

				return total + unitPrice * quantity;
			}, 0);
		});
	}

	async getDisplayedSubtotal(): Promise<number> {
		const subtotal = this.page.locator(
			'.cart-total tr:has(.cart-total-left .nobr:text-is("Sub-Total:")) .cart-total-right .product-price'
		);

		const subtotalText = await subtotal.innerText();

		return Number(subtotalText.trim());
	}

	async applyCoupon(couponCode: string): Promise<void> {
		const couponInput = this.page.locator(
			'input[name="discountcouponcode"]'
		);

		const applyCouponButton = this.page.locator(
			'input[name="applydiscountcouponcode"]'
		);

		await couponInput.fill(couponCode);
		await applyCouponButton.dispatchEvent('click');
	}

	getCouponErrorMessage(): Locator {
		return this.page.locator('.coupon-box .message');
	}
}
