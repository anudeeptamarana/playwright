const { test, expect } = require('@playwright/test');
const { execArgv } = require('node:process');


test('Drop Down Selection', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/');


    // CheckBox
        const day=page.locator("input[id='sunday']");
        await day.check();
        await page.waitForTimeout(3000);
        await page.locator("input[id='tuesday']").check();


    //Radio Buttons
    await page.getByLabel('Male',{ exact: true }).check();

   // console.log(await day.isChecked());
    await expect(day).toBeChecked();

});