import { test, expect } from '@playwright/test'

test('Register new user in OpenCart', async ({ page }) => {

  await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');

  // Fill registration form
  await page.fill('#input-firstname', 'Automation');
  await page.fill('#input-lastname', 'Testing');

  
  await page.fill('#input-email', 'Automationtestesting@gmail.com');

  await page.fill('#input-telephone', '9876543210');

  await page.fill('#input-password', 'Test@123');
  await page.fill('#input-confirm', 'Test@123');

  // Newsletter option
  await page.check('//input[@value="0"]');

  // Privacy policy checkbox
  await page.check('input[name="agree"]');

  // Click Continue
  await page.click('input[value="Continue"]');

  // Assertion
  await expect(page.locator('h1')).toHaveText('Your Account Has Been Created!');

});
