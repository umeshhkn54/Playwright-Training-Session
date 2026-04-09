import { test, expect } from '@playwright/test';
import { LoginPage } from '../Pages/loginpage';
import { TestData } from '../test data/logindata';

test('Login and validate products page', async ({ page }) => {

    const login = new LoginPage(page);

    await login.gotoLoginPage();

    await login.login(TestData.username, TestData.password);

    // validation
    await expect(page.locator('.title')).toHaveText('Products');

});