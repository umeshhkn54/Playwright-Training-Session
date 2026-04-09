import { test, expect } from '@playwright/test'

test.skip('frames', async ({ page }) => {

    await page.goto('https://ui.vision/demo/webtest/frames/');
    await page.waitForTimeout(5000);

    const frame = await page.frame('url:https://ui.vision/demo/webtest/frames/frame_1.html');
    await frame?.locator('//input[@name="mytext1"]').fill('Text');

    await page.waitForTimeout(3000);


    await page.close();

});
 
test('nasted frames', async ({ page }) => {

    await page.goto('https://ui.vision/demo/webtest/frames/');
    await page.waitForTimeout(5000);
    //frames 3
    const frame3 = await page.frame({ url: 'https://ui.vision/demo/webtest/frames/frame_3.html' });
    frame3?.locator("//input[@name = 'mytext3']").fill("Hello");

    //nested frames
    const childframes = await frame3?.childFrames();
    console.log(childframes);
    await childframes?.[0]?.locator('//div[@data-answer-value = "Web Testing"]').check();

    await page.waitForTimeout(10000);


    await page.close();

});