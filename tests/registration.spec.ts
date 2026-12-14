import { test, expect } from '../fixtures/test-fixtures';
import { generateUniqueUser } from '../utils/test-data';

test.describe('Demo Web Shop - User Registration', () => {
  test('should register a new user successfully', async ({
        registerPage,
        page,
    }) => {
        const user = generateUniqueUser();

        await registerPage.navigate();
        await registerPage.registerUser(user);

        await expect(registerPage.getRegistrationSuccessMessage())
            .toHaveText('Your registration completed');
    });
});