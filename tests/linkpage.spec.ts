import { test, expect } from '@playwright/test'

test('page links', async ({ page }) => {
  await page.waitForTimeout(3000);

  await page.goto("https://www.tutorialspoint.com/selenium/practice/links.php")


  // Click on "Created" link
  await page.locator('#created').click();


  const message = await page.locator("(//div[@class='create'])[1]").textContent();

  // Validate response contains "201 Created"
  await expect(message).toContain('201');
  await expect(message).toContain('Created');

})



test('Bad Request using partial text', async ({ page }) => {
  await page.goto('https://www.tutorialspoint.com/selenium/practice/links.php');


  await page.locator('#bad-request').click();


  const message = await page.locator("//div[@class='brequest']").textContent();

  // Validate response contains "400"
  await expect(message).toContain('400');
  await expect(message).toContain('Bad Request');

});

//total links
test('Task 3 - Count total links', async ({ page }) => {
  await page.goto('https://www.tutorialspoint.com/selenium/practice/links.php');

  // Find all <a> elements
  const links = await page.locator('a').all();

  // Count links
  const count = links.length;

  console.log('Total number of links:', count);

  // Optional assertion
  expect(count).toBeGreaterThan(0);

});