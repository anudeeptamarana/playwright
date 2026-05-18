import { test, expect } from '@playwright/test';

test('hover example', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');

  // Hover over an element
  
  await page.waitForTimeout(3000);
  await page.locator('button[name="start"]').scrollIntoViewIfNeeded();
  await page.hover('button[name="start"]');
  await page.locator('button[name="start"]').click();





  // Validate something appears after hover
  await expect(page.locator('button[name="stop"]')).toBeVisible();




  //
  //await page.locator('selector').click({ button: 'right', force: true });  Right CLick using Mouse
//await page.locator('selector').dblclick();          DOUBLE CLICK USING MOBILE
//await page.dragAndDrop('source-selector', 'target-selector');      menu.dragTo(home) if theyre variables storing locators

//await page.keyboard.press('Enter'); keyboard
//await page.keyboard.press('Control+A'); // Select all
//await page.keyboard.press('Control+C'); // Copy
//await page.keyboard.press('Control+V'); // Paste

});
