import { test, expect } from '@playwright/test';


test('Upload Download', async ({ page }) => {
  //test.setTimeout(12000);
  // Navigate to website
  await page.goto('https://demoqa.com/automation-practice-form/');

  // Enter Name
  await page.locator('#firstName').fill('Umesh');
  await page.locator('#lastName').fill('K N');
  // Enter Email
  await page.locator('#userEmail').fill('Umesh@gmail.com');

  // Select Gender (Female)
  await page.locator('input[value="Male"]').check();
  await page.locator('#userNumber').fill('9632128152');
  await page.locator('#dateOfBirthInput').fill('23 Jan 2026');
  await page.keyboard.press('Enter');
  await page.keyboard.press('Tab');

  // Select Subject
  await page.locator('#subjectsInput').fill('Maths');
  await page.keyboard.press('Enter');
  // Close dropdown
  await page.keyboard.press('Tab');

  //Hobbies
  //await page.locator('//label[text()="Reading"]').click();

  //Input files
  await page.locator('#uploadPicture').setInputFiles('test data/image.jpg');

  //Verify filename is displayed on the page
  await page.locator('#currentAddress').fill('Bangalore');


  // Select State
 
  await page.locator('//div[text()="Select State"]').fill('NCR');
  await page.keyboard.press('Enter');

  await page.locator('#submit').click();


});