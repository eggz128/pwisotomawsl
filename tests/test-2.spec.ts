import { test, expect } from '@playwright/test';

test('test', {tag: ['@RunMe', '@Smoke']} , async ({ page }) => {
  await page.goto('https://www.edgewordstraining.co.uk/webdriver2/');
  await page.locator('html').click();
  await expect(page.getByRole('heading')).toContainText('Web Testing Index Page V2 Sprint2');
});
