import { test, expect } from '@playwright/test'

test('Dropdown', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/');

    //single dropdown
    await page.locator('#country').selectOption('India');


    //multiple dropdown
    const dropdown = await page.locator('#colors');

    await dropdown.selectOption([

        { label: 'Red' },
        { label: 'Blue' },
        { label: 'Green' }
    ]);

    
    });

    //bootstrap dropdown

    test.skip('boot strap',async ({page})=> {

    await page.goto('https://getbootstrap.com/docs/5.0/components/dropdowns/');

  // Click dropdown button
  await page.locator('button:has-text("Dropdown button")').first().click();

    });

//autosuggestion


    test.only('Auto suggestion dropdown',async ({page})=> {

    await page.goto('https://www.amazon.in/');
    await page.waitForTimeout(2000);

   await page.locator('#twotabsearchtextbox').fill('Iphone');

   await page.locator('//div[@aria-label="iphone air"]').click();  







    });

