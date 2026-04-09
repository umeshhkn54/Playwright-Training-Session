import { test, expect} from '@playwright/test';

test('Handle New Window', async ({ browser}) => {

  const context = await browser.newContext();
  const page = await context.newPage();

  // Open the page
  await page.goto('https://www.tutorialspoint.com/selenium/practice/browser-windows.php');

  // Wait for new window + click button
  const [newPage] = await Promise.all([
    context.waitForEvent('page'),  
    page.locator('//button[@title="New Tab"]').click()  
  ]);

  // Wait for new window to load
  await newPage.waitForLoadState();

  // Get text from new window
  const text = await newPage.locator("//h1[normalize-space()='Selenium - Automation Practice Form']").textContent();

  // Validate text
  await expect(text).toContain('Selenium');

});

test('Handle Multiple Windows and Print Titles', async ({ browser }) => {

  const context = await browser.newContext();
  const page = await context.newPage();

  // Open the page
  await page.goto('https://www.tutorialspoint.com/selenium/practice/browser-windows.php');

  // Click button multiple times to open windows
  await Promise.all([
    context.waitForEvent('page'),
    page.locator('//button[@title="New Tab"]').click()
  ]);

  await Promise.all([
    context.waitForEvent('page'),
    page.locator('//button[text()="New Window"]').click()
  ]);

  // Get all open pages (windows/tabs)
  const pages = context.pages();

  // Loop through each page and print title
  for (const p of pages) {
    await p.waitForLoadState();
    const title = await p.title();
    console.log('Page Title:', title);
  }
})


