
import { test } from '@playwright/test';

test('Click the first matching product.', async({page}) => {
  await page.goto("https://www.amazon.in/");
  await page.getByRole('searchbox', { name: 'Search Amazon.in' }).fill('Mobiles');
  await page.locator("//input[@id='nav-search-submit-button']").click();
  await page.locator("(//h2[@class='a-size-medium a-spacing-none a-color-base a-text-normal']/child::span)[1]").click();
});