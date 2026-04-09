import { test, expect } from "@playwright/test"

test.describe('OrangeHRM Tests', () => {

  test('@smoke Login and validate Dashboard', async ({ page }) => {
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    // Login
    await page.locator('input[name="username"]').fill('Admin');
    await page.locator('input[name="password"]').fill('admin123');
    await page.locator('button[type="submit"]').click();

    // Validate Dashboard
    await expect(page.locator('h6')).toHaveText('Dashboard');
  });

  test('@regression Validate PIM Module', async ({ page }) => {
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    // Login
    await page.fill('input[name="username"]', 'Admin');
    await page.fill('input[name="password"]', 'admin123');
    await page.click('button[type="submit"]');

    // Click PIM
    await page.locator('//span[text()="PIM"]').click();

    // Validate PIM Page
    await expect(page.locator('h6')).toHaveText('PIM');
  });

});