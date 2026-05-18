const { test, expect } = require('@playwright/test');


test('Drop Down Selection', async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");
  const country=page.locator("#country");

  await country.selectOption({label:'Germany'});
  await page.waitForTimeout(3000);

  await country.selectOption({value:'australia'});
  await page.waitForTimeout(3000);

  await country.selectOption({index:7});
  await page.waitForTimeout(3000);

  await country.selectOption("United Kingdom");
    await page.waitForTimeout(3000);

  //
//  
    const count = await country.locator('option').count();

    console.log(count);


});