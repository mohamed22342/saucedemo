import { test, expect } from '@playwright/test';

test.describe('SauceDemo - Add to cart', () => {
  test('standard_user can add Sauce Labs Backpack to the cart', async ({ page }) => {
    const productName = 'Sauce Labs Backpack';

    // 1. Login
    await page.goto('https://www.saucedemo.com/');
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();

    // 2. Verify login succeeded
    //    Note: the browser <title> is "Swag Labs"; "Products" is the page header.
    await expect(page).toHaveURL(/\/inventory/);
    await expect(page.locator('[data-test="title"]')).toHaveText('Products');

    // 3. Add the product to the cart (scoped to the product's card, not a hardcoded id)
    const productCard = page
      .locator('[data-test="inventory-item"]')
      .filter({ hasText: productName });
    await productCard.getByRole('button', { name: 'Add to cart' }).click();

    // Button should flip to "Remove" and the cart badge should show 1
    await expect(productCard.getByRole('button', { name: 'Remove' })).toBeVisible();
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1');

    // 4. Open the cart
    await page.locator('[data-test="shopping-cart-link"]').click();
    await expect(page).toHaveURL(/\/cart/);
    await expect(page.locator('[data-test="title"]')).toHaveText('Your Cart');

    // 5. Verify the product is in the cart
    const cartItems = page.locator('[data-test="inventory-item"]');
    await expect(cartItems).toHaveCount(1);
    await expect(cartItems.locator('[data-test="inventory-item-name"]')).toHaveText(productName);
    await expect(cartItems.locator('[data-test="item-quantity"]')).toHaveText('1');
  });
});
