import { test, expect } from '@playwright/test'

test.skip('mousehover', async ({ page }) => {

        await page.goto('https://www.nopcommerce.com/en/get-started');
        //mouse hover action
        await page.locator('//span[text()="Downloads"]').hover();

        await page.waitForTimeout(4000);
        await page.close();

    })

test.skip('Mouse Hover', async ({ page }) => {

    await page.goto('https://vinothqaacademy.com/mouse-event/');

    //onst rightclick = await page.locator('//button[text()="Right Click Me"]');
    //await rightclick.click({ button: 'right' })


    // doudle click action

    await page.locator('//button[text()="Double Click Me"]').dblclick();

    await expect(page.locator('#doubleStatus')).toBeTruthy();

    await page.waitForTimeout(4000);

})


test('dragdrop', async ({ page }) => {

    await page.goto('https://vinothqaacademy.com/mouse-event/');
     await page.waitForTimeout(4000);
    const drag =await page.locator('#dragItem');
     const dropHere =await page.locator('#dropZone');

     await drag.dragTo(dropHere);

     await page.waitForTimeout(4000);


})