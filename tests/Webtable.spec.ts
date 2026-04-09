import { test, expect } from '@playwright/test'

test('Webtable', async ({ page }) => {


    await page.goto('https://testautomationpractice.blogspot.com/');

    await page.locator('#productTable');

    // Count columns
    const columns = await page.locator('#productTable thead tr th').count();
    console.log('Total Columns:', columns);

    // Count rows
    const rows = await page.locator('#productTable tbody tr').count();
    console.log('Rows per page:', rows);

   // check the checkboxes

   await page.goto('https://testautomationpractice.blogspot.com/');

  const products = ['Laptop', 'Smartphone', 'Tablet'];

  for (const product of products) {

    const row = page.locator('#productTable tbody tr')
                    .filter({ hasText: product });

    await row.locator('input[type="checkbox"]').check();

  }








})