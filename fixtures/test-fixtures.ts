import { test as base, expect } from '@playwright/test';

import { RegisterPage } from '../pages/RegisterPage';
import { HomePage } from '../pages/HomePage';
import { SearchPage } from '../pages/SearchPage';
import { WishlistPage } from '../pages/WishlistPage';
import { ShoppingCartPage } from '../pages/ShoppingCartPage';

type AppFixtures = {
  registerPage: RegisterPage;
  homePage: HomePage;
  searchPage: SearchPage;
  wishlistPage: WishlistPage;
  shoppingCartPage: ShoppingCartPage;
};

export const test = base.extend<AppFixtures>({
  registerPage: async ({ page }, use) => {
    await use(new RegisterPage(page));
  },

  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },

  searchPage: async ({ page }, use) => {
    await use(new SearchPage(page));
  },

  wishlistPage: async ({ page }, use) => {
    await use(new WishlistPage(page));
  },

  shoppingCartPage: async ({ page }, use) => {
    await use(new ShoppingCartPage(page));
  },
});

export { expect };
