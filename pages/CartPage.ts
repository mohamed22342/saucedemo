import { Page, Locator } from '@playwright/test';

export class CartPage {
  readonly title: Locator;
  readonly items: Locator;

  constructor(private readonly page: Page) {
    this.title = page.locator('[data-test="title"]');
    this.items = page.locator('[data-test="inventory-item"]');
  }

  item(name: string): Locator {
    return this.items.filter({ hasText: name });
  }
}
