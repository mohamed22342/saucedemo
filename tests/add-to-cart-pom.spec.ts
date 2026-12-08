import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';

test('standard_user can add Sauce Labs Backpack to the cart (POM)', async ({ page }) => {
  const product = 'Sauce Labs Backpack';
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);
  const cartPage = new CartPage(page);

  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');

  await expect(page).toHaveURL(/\/inventory/);
  await expect(inventoryPage.title).toHaveText('Products');

  await inventoryPage.addToCart(product);
  await expect(inventoryPage.cartBadge).toHaveText('1');

  await inventoryPage.openCart();
  await expect(page).toHaveURL(/\/cart/);
  await expect(cartPage.title).toHaveText('Your Cart');
  await expect(cartPage.items).toHaveCount(1);
  await expect(cartPage.item(product).locator('[data-test="inventory-item-name"]')).toHaveText(product);
});
