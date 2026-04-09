import{test, expect} from '@playwright/test'

test('Add to cart to product', async({page})=>{


await page.goto('https://www.saucedemo.com/');

await page.locator('#user-name').fill('standard_user');
await page.locator('#password').fill('secret_sauce');

await page.locator('#login-button').click();

await page.locator('#add-to-cart-sauce-labs-backpack').click();

await page.locator('.shopping_cart_badge').click();

await expect(page.locator("//span[@class='title']")).toHaveText('Your Cart');

await page.close();














})