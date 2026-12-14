import type { Page } from '@playwright/test';
import { BasePage } from './BasePage';
import type { UserData } from '../utils/test-data';

export class RegisterPage extends BasePage {
	constructor(page: Page) {
		super(page);
	}

	async navigate(): Promise<void> {
		await this.navigateTo('/register');
	}

	async registerUser(user: UserData): Promise<void> {
		await this.page.getByRole('radio', {
		name: 'Male',
		exact: true,
		}).check();

		await this.page.getByRole('textbox', {
		name: 'First name:',
		}).fill(user.firstName);

		await this.page.getByRole('textbox', {
		name: 'Last name:',
		}).fill(user.lastName);

		await this.page.getByRole('textbox', {
		name: 'Email:',
		}).fill(user.email);

		await this.page.getByRole('textbox', {
		name: 'Password:',
		exact: true,
		}).fill(user.password);

		await this.page.getByRole('textbox', {
		name: 'Confirm password:',
		}).fill(user.password);

		await this.page.getByRole('button', {
		name: 'Register',
		}).click();
	}

	getRegistrationSuccessMessage() {
		return this.page.locator('.result');
	}
}
