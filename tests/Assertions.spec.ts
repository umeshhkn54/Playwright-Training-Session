import { test, expect } from '@playwright/test'

test('Assertiopns', async ({ page }) => {

    await page.goto('https://www.nopcommerce.com/en/register?returnUrl=%2Fen');

       //toHaveURL
    await expect(page).toHaveURL('https://www.nopcommerce.com/en/register?returnUrl=%2Fen');
        // taHave Tiltle
    await expect(page).toHaveTitle('Register - nopCommerce');

    await expect(page.locator('[title="nopCommerce"]')).toBeVisible();

    await expect(page.locator('#register-button')).toBeEnabled();

    await expect(page.locator('#LastName')).toHaveAttribute('name');

    await expect(page.locator('//h1[text()="Register"]')).toHaveText('Register');

    await expect(page.locator('//h1[text()="Register"]')).toContainText('Register');


});
