import { test, expect } from '@playwright/test';

test('Task 12 - Dropdown Handling', async ({ page }) => {
  await page.goto('https://www.tutorialspoint.com/selenium/practice/select-menu.php');
  await page.waitForLoadState('networkidle');
  const dropdown = page.locator('#inputGroupSelect03');
 // Select by label
  await dropdown.selectOption({ label: 'Mr.' });
  await expect(dropdown).toHaveValue('2');
  console.log('Selected by label Mr. → value:', await dropdown.inputValue());
 
  // Select by index
  await dropdown.selectOption({ index: 1 });
  await expect(dropdown).toHaveValue('1');
  console.log('Selected by index 1 → value:', await dropdown.inputValue());
 
  // Select by value
  await dropdown.selectOption({ value: '3' });
  await expect(dropdown).toHaveValue('3');
  console.log('Selected by value 3 → value:', await dropdown.inputValue());
});
 