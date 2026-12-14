# Dyad Tech QA Automation Assignment

## Project Overview

This repository contains a Playwright and TypeScript automation suite for **Scenario 5 — Wishlist to Cart Validation** on the [Tricentis Demo Web Shop](https://demowebshop.tricentis.com/).

The suite follows the Page Object Model (POM) pattern and validates the complete customer workflow:

1. Register a new user.
2. Search for products using `Book`.
3. Add `Fiction EX` and `Health Book` to the wishlist.
4. Verify both products in the wishlist.
5. Update `Health Book` quantity to `2`.
6. Select both products and move them to the cart.
7. Verify `Health Book` in the cart with quantity `2`.
8. Compare the calculated cart subtotal with the displayed subtotal.
9. Apply an invalid coupon and verify its error message.
10. Log out and verify the login link is visible.

**Locally validated browser:** Chromium.

## Technology Stack

- Playwright Test
- TypeScript
- Node.js and npm
- Page Object Model with custom fixtures
- dotenv for optional environment configuration
- HTML Playwright reporter
- GitHub Actions

The project does not define npm scripts; commands use `npx`.

## Prerequisites

- Node.js LTS
- npm
- Internet access
- Chromium installed for Playwright

## Installation

Run these commands from the project root:

```bash
npm ci
npx playwright install chromium
```

For Linux CI environments, browser dependencies can be installed with:

```bash
npx playwright install --with-deps chromium
```

The default application URL is already configured. To override it, copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

The example contains:

```env
BASE_URL=https://demowebshop.tricentis.com
```

## Folder Structure

```text
.
├── .github/workflows/playwright.yml
├── config/environment.ts
├── fixtures/test-fixtures.ts
├── pages/
│   ├── BasePage.ts
│   ├── HomePage.ts
│   ├── RegisterPage.ts
│   ├── SearchPage.ts
│   ├── ShoppingCartPage.ts
│   └── WishlistPage.ts
├── tests/
│   ├── registration.spec.ts
│   └── wishlist-to-cart.spec.ts
├── utils/test-data.ts
├── .env.example
├── package.json
├── package-lock.json
├── playwright.config.ts
└── tsconfig.json
```

Generated report, result, and dependency directories are excluded by `.gitignore`.

## Configuration

`playwright.config.ts` defines:

- `./tests` as the test directory
- HTML reporting
- The Demo Web Shop URL as the default `baseURL`
- Optional `BASE_URL` override
- Chromium, Firefox, and WebKit projects
- Screenshots on failure
- Traces on the first retry
- CI-only retries and worker settings

The Chromium project uses the Desktop Chrome device profile. Chromium is the browser validated locally; Firefox and WebKit are configured but not locally validated.

## POM Architecture

The suite uses custom Playwright fixtures to inject initialized page objects into tests.

- `BasePage` provides shared page navigation.
- `RegisterPage` handles registration.
- `SearchPage` performs product search and exposes result locators.
- `WishlistPage` handles product addition, wishlist verification, quantity updates, and cart selection.
- `ShoppingCartPage` handles cart rows, subtotal calculation, and coupon errors.
- `test-fixtures.ts` registers the page objects as test fixtures.

This keeps browser interactions and locators out of the test scenarios.

## Test Scenarios

### Registration

`tests/registration.spec.ts` verifies that a generated user can register successfully and that the registration completion message is displayed.

### Wishlist to Cart

`tests/wishlist-to-cart.spec.ts` verifies:

- A unique user can register.
- Searching for `Book` returns `Health Book`.
- `Fiction EX` and `Health Book` are added to and displayed in the wishlist.
- `Health Book` quantity can be updated to `2`.
- Both products are selected for the cart operation; Health Book is explicitly verified in the cart with quantity 2.
- `Health Book` is present in the cart with quantity `2`.
- The calculated subtotal matches the displayed subtotal.
- An invalid coupon displays an error message.
- Logout returns the user to a logged-out state.

The test explicitly verifies `Health Book` in the cart; it does not assert the presence of both products in the cart.

## Test Data

`utils/test-data.ts` generates a unique email for every test run using a timestamp and random suffix. Fixed registration values are used for the remaining form fields.

The README intentionally does not expose test credentials.

## Running Tests

Run commands from the project root.

### Registration test

```bash
npx playwright test tests/registration.spec.ts --project=chromium
```

### Wishlist to cart test

```bash
npx playwright test tests/wishlist-to-cart.spec.ts --project=chromium
```

### Full Chromium suite

```bash
npx playwright test --project=chromium
```

### TypeScript check

```bash
npx tsc --noEmit
```

## HTML Report

The HTML reporter is configured by default. Generate and open the report with:

```bash
npx playwright test --project=chromium --reporter=html
npx playwright show-report
```

The generated report is stored in `playwright-report/`.

## CI/CD

`.github/workflows/playwright.yml` runs on pushes and pull requests targeting `main` or `master`.

The workflow:

1. Checks out the repository.
2. Sets up Node.js LTS.
3. Runs `npm ci`.
4. Installs Playwright browsers and dependencies.
5. Runs `npx playwright test --project=chromium`.
6. Uploads the HTML report as a workflow artifact.

The workflow executes the Chromium project only, matching the browser validated locally.

## Known Limitations

- Tests run against the live Demo Web Shop website and require internet access.
- Registration creates a real account on the external website.
- The suite does not use a local application server or API mocks.
- Chromium is locally validated; Firefox and WebKit are configured but not locally validated.
- The project currently has no npm scripts.
