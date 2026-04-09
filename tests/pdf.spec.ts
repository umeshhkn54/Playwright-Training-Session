import { test, expect } from '@playwright/test'

test('Generate Pdf', async ({ page }) => {

    await page.goto('https://www.flipkart.com/');
    await page.pdf({ path: 'flipkart.pdf' });


})

test(' Pdf', async ({ page }) => {

    await page.goto('https://www.flipkart.com/');
    const pdfBuffer = await page.pdf({
        path: 'flipkart1.pdf',
        format: 'A4',
        printBackground: true
    });

    console.log('PDF created successfully!');

})
