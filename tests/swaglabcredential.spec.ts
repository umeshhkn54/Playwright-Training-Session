import { test, expect } from '@playwright/test';

const users: string[] = [
  'standard_user',
  'locked_out_user',
  'problem_user',
  'performance_glitch_user',
  'error_user',
  'visual_user'
];

const password: string = 'secret_sauce';

test('Verify login with valid username credential', async ({ page }) => {

  await page.goto('https://www.saucedemo.com/');

  await page.locator('#user-name').fill(users[0]);
  await page.locator('#password').fill(password);
  await page.getByRole('button', { name: 'Login' }).click();

  // Assertion
  await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
  await expect(page.locator('.title')).toHaveText('Products');

});
