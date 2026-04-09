import { test, expect } from '@playwright/test';

test.describe('SauceDemo Hooks', () => {

  // Before each test login test
  test.beforeEach(async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.fill('#user-name', 'standard_user');
    await page.fill('#password', 'secret_sauce');

    await page.click('#login-button');

  });

  // After each test logout test
  test.afterEach(async ({ page }) => {

    await page.click('#react-burger-menu-btn');
    await page.click('#logout_sidebar_link');

  });

  test('Verify Products page is visible', async ({ page }) => {

    await expect(page.locator('.title')).toHaveText('Products');

  });



});