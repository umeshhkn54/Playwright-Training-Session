import{test, expect} from '@playwright/test'

test(' simple screenshot ', async({page})=>{


await page.goto('https://www.saucedemo.com/');

await page.screenshot({path: 'Screenshot/saucedemo.png'});
console.log('Simple Screenshot taken with login page');

})

test('Full screenshot ', async({page})=>{


await page.goto('https://www.saucedemo.com/');

await page.screenshot({path: 'Screenshot/saucedemofull.png', fullPage: true});
console.log(' Full Screenshot taken with login page');

})

test('Particular Element screenshot ', async({page})=>{


await page.goto('https://www.saucedemo.com/');

await page.locator("//div[text()='Swag Labs']").screenshot({path:'Screenshot/saucedemoElement.png'});
console.log(' Screenshot with particular Element taken with login page');

})
test('Screenshotby using timestamp', async({page})=>{


await page.goto('https://www.saucedemo.com/');
await page.screenshot({path : 'Screenshot/saucedemotimestamp-${Date.now()}).png',fullPage: true});
console.log(' Screenshot timestamp taken with login page');

})

test('Capture clip Screenshotby ', async({page})=>{


await page.goto('https://www.saucedemo.com/');
await page.screenshot({path : 'Screenshot/Clip screenshot.png', clip:{x : 0, y:0, width:1200, height:800}});
console.log('Capture clip Screenshot');

})
