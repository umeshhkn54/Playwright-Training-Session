import {test, expect } from "@playwright/test";


test('checbox', async({page})=>{

//radiobutton
await page.goto('https://testautomationpractice.blogspot.com/');
const checkbox = page.locator('#male');

await checkbox.click();
await expect(checkbox).toBeChecked();



})