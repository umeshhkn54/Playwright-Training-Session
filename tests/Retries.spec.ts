import { test, expect } from '@playwright/test'

test('retries on test', async ({ page }) => {

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');


    // Login
    await page.locator('input[name="username"]').fill('Admin');
    await page.locator('input[name="password"]').fill('admin123'); 
    await page.locator('button[type="submit"]').click();

    // Validate Dashboard
    await expect(page.locator('h6')).toHaveText('Dashboard'); ////Retries on  config.ts then goto restries




    await page.close();


})