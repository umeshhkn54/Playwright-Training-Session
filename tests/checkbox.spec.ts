import { test, expect } from "@playwright/test";

test.only('checbox', async ({ page }) => {

    //check boxes
    await page.goto('https://testautomationpractice.blogspot.com/');

    await  page.locator('#sunday').check();
    

    //multiple checkboxes
    const days=['#sunday', '#friday', '#wednesday'];

    for(const day of days){

        await page.locator(day).check();

    }

})