const { test, expect } = require('@playwright/test');

test('handle multiple tabs example', async ({ browser }) => {

  // Step 1: Create browser context and page
  const context = await browser.newContext();
  const page = await context.newPage();

  // Step 2: Open test website
  await page.goto('https://the-internet.herokuapp.com/windows');

  // Step 3: Wait for new tab + click
  const [newPage] = await Promise.all([
    context.waitForEvent('page'),   // listen for new tab
    page.click('text=Click Here')   // action that opens tab
  ]);


  
    // Get all tabs
    const pages = context.pages();

    console.log("The length of Pages: "+pages.length); // 👉 2


  // Step 4: Wait until new tab is fully loaded
  await newPage.waitForLoadState();

  // Step 5: Print titles of both pages
  console.log('Parent Title:', await page.title());
  console.log('Child Tab Title:', await newPage.title());

  // Step 6: Assertion
  await expect(newPage.locator('h3')).toHaveText('New Window');

  // Step 7: Switch (bring new tab to front)  Makes the new Page as an active tab
  await newPage.bringToFront();

  // Step 8: Close new tab
  await newPage.close();

  // Step 9: Continue on parent page
  await page.bringToFront();
});



