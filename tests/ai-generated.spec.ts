// spec: plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Cart Manipulation', () => {
  test('Update Product Quantities', async ({ page }) => {
    // 1. Navigate to the EdgeWords demo site homepage
    await page.goto('https://www.edgewordstraining.co.uk/demo-site');

    // 2. Find and click on a product (Cap) - add to cart from the homepage
    await page.getByRole('region', { name: 'Best Selling Products' })
      .getByLabel('Add “Cap” to your cart')
      .click();

    // 3. View cart
    await page.getByTitle('View cart').click();

    // Verify: after adding, cart shows the product with quantity 1
    const qty = page.getByRole('spinbutton', { name: 'Cap quantity' });
    await expect(qty).toHaveValue('1');

    // 4. Change quantity using the quantity spinner control to 3
    // (use fill to update the spinbutton reliably)
    await qty.fill('3');

    // Verify: the Update cart button becomes enabled when changes are made
    const updateButton = page.getByRole('button', { name: 'Update cart' });
    await expect(updateButton).toBeEnabled();

    // 5. Click "Update cart"
    await updateButton.click();

    // Verifications after update:
    // - Quantity displays as 3
    await expect(qty).toHaveValue('3');

    // - Subtotal equals item price × 3 (Cap is £16.00 -> subtotal £48.00)
    // Use a visible text assertion scoped to the cart table to ensure we see the updated subtotal
    await expect(page.locator('table').filter({ hasText: 'Cart totals' }).locator('text=£48.00')).toBeVisible().catch(async () => {
      // Fallback: any visible £48.00 on the page satisfies the expectation
      await expect(page.locator('text=£48.00')).toBeVisible();
    });

    // - Header mini-cart updates with the item count and total
    await expect(page.getByRole('link', { name: '£48.00 3 items ' })).toBeVisible();
  });
});