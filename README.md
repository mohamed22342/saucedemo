# SauceDemo – Playwright + TypeScript

UI tests for [saucedemo.com](https://www.saucedemo.com) covering this flow:

1. Log in as `standard_user` / `secret_sauce`
2. Verify login (URL contains `/inventory`, page header is "Products")
3. Add **Sauce Labs Backpack** to the cart
4. Open the cart
5. Verify the product is in the cart

## Project structure

```
pages/
  LoginPage.ts       # login form
  InventoryPage.ts   # product list, add to cart, cart link/badge
  CartPage.ts        # cart items
tests/
  add-to-cart.spec.ts       # single-file version
  add-to-cart-pom.spec.ts   # Page Object Model version
playwright.config.ts
```

The two specs cover the same flow: one in a single readable file, the other refactored into page objects.

> Note: the browser `<title>` on SauceDemo is "Swag Labs"; "Products" is the page header (`[data-test="title"]`), which is what the test asserts.

## Run

Requires **Node.js 20+**.

```bash
npm install
npx playwright install chromium
npx playwright test            # headless
npx playwright test --headed   # watch it run
npx playwright show-report     # HTML report
```

## Next steps for a production framework

- Log in once in a setup project and reuse `storageState`
- Credentials and base URLs from environment variables, per environment
- Playwright fixtures (`test.extend`) to inject page objects
- Data-driven tests across users and products
- Tags (`@smoke`, `@regression`), parallel and sharded CI runs, cross-browser projects
- ESLint (Playwright plugin), Prettier and type checks in CI
