
import{test, expect, chromium, BrowserContext, Page} from '@playwright/test'

test('browsercontext', async({})=>{


const browser= await chromium.launch();
const browser_Context:BrowserContext =await browser.newContext();
const page: Page =await browser_Context.newPage();

await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login')

// Login
  await page.fill('#input-email', 'test@gmail.com');
  await page.fill('#input-password', 'test123');
  await page.click('input[value="Login"]');

  // Validate successful login
  await expect(page.locator('h2')).toHaveText('My Account');

  // Close context
  await browser_Context.close();
  




})