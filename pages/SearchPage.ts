import type { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class SearchPage extends BasePage {
	constructor(page: Page) {
		super(page);
	}

	async searchForProduct(keyword: string): Promise<void> {
		const searchTextbox = this.page.locator('#small-searchterms');
		const searchButton = this.page.getByRole('button', {
			name: 'Search',
			exact: true,
		});

		await searchTextbox.fill(keyword);

		await Promise.all([
			this.page.waitForURL(
				url =>
					url.pathname === '/search' &&
					url.searchParams.get('q') === keyword
			),
			searchButton.click(),
		]);
	}

	getProductResult(productName: string): Locator {
		return this.page.getByRole('link', {
			name: productName,
			exact: true,
		});
	}
}