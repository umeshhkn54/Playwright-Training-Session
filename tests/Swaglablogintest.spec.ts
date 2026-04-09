import { test, expect } from '@playwright/test';
import { LoginPage } from '../Pages/Swaglablogin';
import testData from '../test data/logincredential.json';


test('Login and validate products page', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login(testData.username, testData.password);

    // validation
    await expect(page.locator('.title')).toHaveText('Products');

});
