# Dyad Tech QA Assignment — Wishlist to Cart Validation

## Project Overview

This project contains a Playwright and TypeScript automation suite for **Scenario 5: Wishlist to Cart Validation** on the Tricentis Demo Web Shop:

https://demowebshop.tricentis.com/

The objective is to automate a complete customer workflow using the Page Object Model (POM) design pattern:

1. Register a new user with a unique email address.
2. Search for products using the keyword `Book`.
3. Add `Fiction EX` and `Health Book` to the wishlist.
4. Verify both products are present in the wishlist.
5. Update the `Health Book` quantity to `2`.
6. Select both products and move them to the shopping cart.
7. Verify the `Health Book` quantity in the cart.
8. Calculate the cart subtotal from product prices and quantities, and compare it with the displayed subtotal.
9. Apply an invalid coupon and verify the error message.
10. Log out and verify the login link is visible.

The browser currently validated for this assignment is **Chromium**.

## Technology Stack

- Playwright Test
- TypeScript
- Node.js and npm
- Page Object Model (POM)
- Custom Playwright fixtures
- dotenv for environment configuration
- HTML Playwright reporter
- GitHub Actions for CI test execution

The repository's `package.json` currently has no npm scripts. Commands are executed directly with `npx`.

## Prerequisites

- Node.js LTS
- npm
- Internet access to `https://demowebshop.tricentis.com/`
- Chromium installed for Playwright

The GitHub Actions workflow uses Node.js LTS and installs Playwright browsers with operating-system dependencies.

## Installation and Setup

1. Clone the repository and enter the project directory:

   ```bash
   git clone <repository-url>
   cd <repository-directory>
   ```

2. Install the exact dependency versions from `package-lock.json`:

   ```bash
   npm ci
   ```

3. Install Chromium for Playwright:

   ```bash
   npx playwright install chromium
   ```

   On Linux CI environments, browser dependencies may also be required:

   ```bash
   npx playwright install --with-deps chromium
   ```

4. Optionally create a `.env` file from the example:

   ```bash
   cp .env.example .env
   ```

   The example defines:

   ```env
   BASE_URL=https://demowebshop.tricentis.com
   ```

   `BASE_URL` is optional because `playwright.config.ts` already defaults to this URL.

## Project Folder Structure

```text
.
├── .github/
│   └── workflows/
│       └── playwright.yml       # GitHub Actions Playwright workflow
├── config/
│   └── environment.ts          # Environment base URL helper
├── fixtures/
│   └── test-fixtures.ts        # Custom POM fixtures
├── pages/
│   ├── BasePage.ts             # Shared navigation helper
│   ├── HomePage.ts             # Home page object placeholder
│   ├── RegisterPage.ts         # Registration actions and locators
│   ├── SearchPage.ts           # Search actions and result locator
│   ├── ShoppingCartPage.ts     # Cart calculations and coupon actions
│   └── WishlistPage.ts         # Wishlist actions and assertions
├── tests/
│   ├── registration.spec.ts     # Independent registration test
│   └── wishlist-to-cart.spec.ts # Complete Scenario 5 workflow
├── utils/
│   └── test-data.ts            # Unique user-data generation
├── .env.example                # Example environment configuration
├── .gitignore
├── package.json
├── package-lock.json
├── playwright.config.ts        # Playwright projects and runtime settings
├── tsconfig.json               # TypeScript compiler settings
└── README.md
```

Generated directories such as `playwright-report/`, `test-results/`, and `node_modules/` are excluded by `.gitignore`.

## Configuration

### `playwright.config.ts`

The configuration:

- Uses `./tests` as the test directory.
- Enables `fullyParallel`.
- Uses the HTML reporter.
- Uses `BASE_URL` from the environment when supplied.
- Defaults `baseURL` to `https://demowebshop.tricentis.com`.
- Captures a trace on the first retry.
- Captures screenshots only when a test fails.
- Defines Chromium, Firefox, and WebKit projects.
- Uses the Desktop Chrome device profile for the Chromium project.
- Uses one worker and two retries when `CI` is set.
- Does not define a local `webServer`; the tests connect directly to the external website.

The current assignment validation is Chromium. The Firefox and WebKit projects exist in the configuration but are not part of the stated Chromium validation.

### `config/environment.ts`

`config/environment.ts` also exposes a `baseUrl` value sourced from `BASE_URL` or the same Demo Web Shop URL. The executable Playwright configuration currently reads `BASE_URL` directly.

### `tsconfig.json`

The TypeScript configuration adds Node.js types. Playwright transforms and executes the TypeScript test files through the Playwright runner.

## Page Object Model

The suite uses custom fixtures to create and inject page objects into each test.

### `BasePage`

`BasePage` stores the shared Playwright `Page` instance and provides `navigateTo(url)`, which uses `page.goto()` with the configured `baseURL`.

### `RegisterPage`

`RegisterPage`:

- Navigates to `/register`.
- Completes the registration form.
- Returns the registration result locator for assertion.

### `SearchPage`

`SearchPage`:

- Fills the verified search textbox using `#small-searchterms`.
- Clicks the Search button.
- Waits for the `/search?q=<keyword>` navigation.
- Returns a product result link locator.

### `WishlistPage`

`WishlistPage`:

- Opens the Books category and selected product.
- Waits for the wishlist AJAX response before navigating away.
- Verifies the response and success notification.
- Navigates to `/wishlist`.
- Returns product row locators.
- Selects products for the cart.
- Updates wishlist quantities.
- Moves selected products to the cart.

### `ShoppingCartPage`

`ShoppingCartPage`:

- Returns cart product rows.
- Calculates subtotal from unit price and quantity.
- Reads the displayed subtotal.
- Applies a coupon code.
- Returns the coupon error-message locator.

### Custom Fixtures

`fixtures/test-fixtures.ts` extends the Playwright base test with:

- `registerPage`
- `homePage`
- `searchPage`
- `wishlistPage`
- `shoppingCartPage`

This allows tests to receive initialized page objects without creating them directly.

## Test Scenarios and Validation Coverage

### Registration Test

`tests/registration.spec.ts` independently validates:

- Navigation to `/register`.
- Registration with generated user data.
- The success message `Your registration completed`.

### Wishlist to Cart Test

`tests/wishlist-to-cart.spec.ts` validates the complete Scenario 5 workflow:

- Registration with a unique email.
- Search with the keyword `Book`.
- Visibility of `Health Book` in search results.
- Addition of `Fiction EX` and `Health Book` to the wishlist.
- Presence of both products in the wishlist.
- Updating `Health Book` quantity to `2`.
- Selecting both products and moving them to the cart.
- Presence of `Health Book` in the cart.
- Cart quantity of `2`.
- Calculated subtotal matching the displayed subtotal.
- Invalid coupon error containing `coupon` or `discount`.
- Successful logout and visibility of the login link.

The test uses the application response and success notification to synchronize wishlist updates before navigation.

## Test Data and Unique User Generation

`utils/test-data.ts` exports `generateUniqueUser()`.

It creates:

- First name: `Sunil`
- Last name: `Automation`
- Password: `Test@12345`
- A unique email in the format:

  ```text
  sunil.qa.<timestamp>-<random-number>@example.com
  ```

The generated email avoids collisions between test runs. The test creates a new user for each execution.

## Running Tests

Run commands from the project root.

### Registration Test

```bash
npx playwright test tests/registration.spec.ts --project=chromium
```

### Wishlist to Cart Test

```bash
npx playwright test tests/wishlist-to-cart.spec.ts --project=chromium
```

### Full Chromium Suite

```bash
npx playwright test --project=chromium
```

The full Chromium suite currently contains the registration and wishlist-to-cart specs.

### Optional TypeScript Check

```bash
npx tsc --noEmit
```

## HTML Report

The configured reporter is `html`, so a test run generates the report in `playwright-report/`.

To explicitly run the Chromium suite with the HTML reporter:

```bash
npx playwright test --project=chromium --reporter=html
```

To open the generated report:

```bash
npx playwright show-report
```

The report is generated in `playwright-report/`. The directory is ignored by Git.

## GitHub Actions

`.github/workflows/playwright.yml` runs on pushes and pull requests targeting `main` or `master`.

The workflow:

1. Checks out the repository.
2. Sets up Node.js LTS.
3. Runs `npm ci`.
4. Installs Playwright browsers and operating-system dependencies.
5. Runs `npx playwright test`.
6. Uploads `playwright-report/` as a workflow artifact when the job is not cancelled.

The workflow uses the repository's configured projects, so its test command is not limited to Chromium.

## Assumptions and Known Limitations

- The tests depend on the live Demo Web Shop website and its current DOM and behavior.
- Test execution requires internet access.
- Registration creates a real account on the external website using a generated email.
- The suite currently has no API mocking or local application server.
- The browser validated for this assignment is Chromium.
- Firefox and WebKit projects are configured but not documented as validated.
- The test suite uses a fresh browser context for each test by default; no shared authentication state is configured.
- The repository does not define npm scripts, so commands use `npx` directly.
- The test suite does not currently include visual regression, accessibility, or cross-browser validation.

## GitHub Submission

Before submission:

1. Review the repository status:

   ```bash
   git status
   ```

2. Add the assignment files:

   ```bash
   git add .
   ```

3. Commit the changes:

   ```bash
   git commit -m "Add Playwright wishlist to cart automation"
   ```

4. Push the current branch:

   ```bash
   git push origin <branch-name>
   ```

If the repository is already connected to GitHub, replace `<branch-name>` with the branch being submitted. Provide the repository URL and branch name with the assignment submission.
