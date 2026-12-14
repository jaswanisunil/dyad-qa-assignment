import { test, expect } from '../fixtures/test-fixtures';
import { generateUniqueUser } from '../utils/test-data';

test.describe('Demo Web Shop - Wishlist to Cart', () => {
    test('should validate wishlist, cart subtotal, invalid coupon and logout', async ({
        page,
        registerPage,
        searchPage,
        wishlistPage,
        shoppingCartPage,
    }) => {
        const user = generateUniqueUser();
        const products = ['Fiction EX', 'Health Book'];

        // Step 1: Register a new user
        await registerPage.navigate();
        await registerPage.registerUser(user);

        await expect(
            registerPage.getRegistrationSuccessMessage()
        ).toHaveText('Your registration completed');

        // Step 2: Search for a product using keyword "Book"
        await searchPage.searchForProduct('Book');

        await expect(
            searchPage.getProductResult('Health Book')
        ).toBeVisible();


        // Step 3: Add two books to wishlist
        for (const product of products) {
            await wishlistPage.addProductToWishlist(product);
        }

        // Step 4: Verify both products are in wishlist
        await wishlistPage.navigate();

        for (const product of products) {
            await expect(
                wishlistPage.getProductRow(product)
            ).toBeVisible();
        }

        // Step 5: Update Health Book quantity to 2
        await wishlistPage.updateProductQuantity('Health Book', 2);

        // Step 6: Select products for cart
        for (const product of products) {
            await wishlistPage.selectProductForCart(product);
        }

        await wishlistPage.moveSelectedProductsToCart();

        // Step 7: Verify Health Book is in cart
        await expect(
            shoppingCartPage.getProductRow('Health Book')
        ).toBeVisible();

        const healthBookRow =
            shoppingCartPage.getProductRow('Health Book');

        await expect(
            healthBookRow.locator('input[name^="itemquantity"]')
        ).toHaveValue('2');

        // Step 8: Verify cart subtotal calculation
        const calculatedSubtotal =
            await shoppingCartPage.calculateCartSubtotal();

        const displayedSubtotal =
            await shoppingCartPage.getDisplayedSubtotal();

        expect(displayedSubtotal).toBeCloseTo(
            calculatedSubtotal,
            2
        );

        // Step 9: Apply invalid coupon
        await shoppingCartPage.applyCoupon('INVALID-TEST-COUPON');

        await expect(
            shoppingCartPage.getCouponErrorMessage()
        ).toBeVisible();

        await expect(
            shoppingCartPage.getCouponErrorMessage()
        ).toContainText(/coupon|discount/i);

        // Step 10: Logout
        const logoutLink = page.getByRole('link', {
            name: 'Log out',
        });

        await Promise.all([
            page.waitForURL(url => url.pathname === '/'),
            logoutLink.click(),
        ]);

        // Verify logout
        await expect(
            page.getByRole('link', { name: 'Log in' })
        ).toBeVisible();
    });
});
