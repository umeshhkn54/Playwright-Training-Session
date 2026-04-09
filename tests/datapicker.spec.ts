import { test, expect } from '@playwright/test'


test.skip('datapicker', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/');

    //fill method
    await page.locator('#datepicker').fill('03/25/2026');

})


test('datapicker1', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/');

    await page.waitForTimeout(3000);


    await page.locator('#datepicker').click();

    const year = '2027';
    const month = 'May';
    const date = '9';

    while (true) {
        const currentMonth = await page.locator('.ui-datepicker-month').textContent();
        const currentYear = await page.locator('.ui-datepicker-year').textContent();

        if (currentMonth == month && currentYear == year) {
            break;

        }
        await page.locator("//span[text()='Next']").click();
    }
    
    const dates = await page.locator("//a[@class='ui-state-default']").all();

    for (const day of dates) {
        const value = await day.textContent();

        if (value === date) {
            await day.click();
            break;
        }
    }




})