import {test, expect} from '@playwright/test'

test('keyboard actions', async({page})=>{

 await page.goto('https://gotranscript.com/text-compare');

 await page.waitForTimeout(3000);

 await page.locator('//*[@name="text1"]').fill('Playwright Automation');
// select the test
 await page.keyboard.press('Control+A');

// copy the text

await page.keyboard.press('Control+C');

// tab

await page.keyboard.down('Tab');

await page.keyboard.up('Tab');

//paste the text
await page.keyboard.press('Control+V');

 await page.waitForTimeout(5000);
 await page.close();





})