import { test, expect } from '@playwright/test'
 import data from '../test data/logincredential.json';

test('testdata with credential ', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.fill('standard_user',data.username);

    await page.fill('secret_sauce', data.password);

    await page.locator('#login-button').click();
    await page.waitForTimeout(40000);

    await page.close();








})