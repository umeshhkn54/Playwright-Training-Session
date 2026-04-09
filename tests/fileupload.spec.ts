import { test, expect } from "@playwright/test";

test('fileupload', async ({ page }) => {

    await page.goto('https://davidwalsh.name/demo/multiple-file-upload.php');

    //fileupload

    await page.locator('#filesToUpload').setInputFiles('test data/manual-testing.pdf');


    //number of file upload

    await page.locator('#filesToUpload').setInputFiles([
        'test data/manual-testing.pdf',
        'test data/TestAutomation.pdf'
    ]);

    await page.close();



})

