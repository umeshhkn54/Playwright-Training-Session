import { test, expect } from '@playwright/test'

test('simple alert', async ({ page }) => {

  await page.goto('https://testautomationpractice.blogspot.com/');

  //simple alert
  page.on('dialog', async dialog => {
    expect(dialog.message()).toContain('I am an alert box!');
    await dialog.accept();
  });

  await page.click('#alertBtn');

})

test('confrimation alert', async ({ page }) => {

  await page.goto('https://testautomationpractice.blogspot.com/');

  page.on('dialog', async dialog => {
    expect(dialog.message()).toContain('Press a button!');
    await dialog.dismiss();
  });

  await page.click('#confirmBtn');


})

test('prompt alert', async ({ page }) => {

  await page.goto('https://testautomationpractice.blogspot.com/');

  page.on('dialog', async dialog => {
    expect(dialog.message()).toContain('Please enter your name:');
    await dialog.accept('Hello');
  });

  await page.click('#promptBtn');


})

