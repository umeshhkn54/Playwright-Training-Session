import { test, expect } from '@playwright/test'

test('tabswitch', async ({ page }) => {

    await page.goto('https://demo.automationtesting.in/Windows.html');

    await page.waitForTimeout(3000);

    //switch to new tab

    const [newPage] = await Promise.all([
        page.context().waitForEvent('page'),
        page.click('button:has-text("click")')
    ]);


    await page.waitForTimeout(3000);
  //  expect(await page.locator("//a[text()='Register now!']").isVisible().toBeTruthy());
   await expect(page.getByRole('link', { name: 'Register' })).toBeVisible();

    await page.waitForTimeout(3000);


});