const { test, expect } = require('@playwright/test');

// // SIMPLE ALERT
// test('Alerts', async ({ page }) => {
//   await page.goto('https://testautomationpractice.blogspot.com/');

//   // ALERT
//   page.once('dialog', async dialog => {
//     console.log(dialog.message());
//     await page.waitForTimeout(3000);
//     await dialog.accept();
//   });

//   await page.locator('#alertBtn').scrollIntoViewIfNeeded();
//   await page.locator('#alertBtn').click();




//   // PROMPT ALERT
//   page.once('dialog', async dialog => {
//     console.log(dialog.message());
//     await page.waitForTimeout(3000);

//     await dialog.accept("Hi ANUDEEP Good to GO");
    

//   });

//   //await page.locator('#promptBtn').click();
//   const result = await page.locator('#promptBtn').textContent();
//   console.log('Result Text:', result);
    
  

// });


test('Prompt Alert', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/');
  
    // Enable alert handling
    page.on('dialog', async dialog => {
      // Verify type of dialog
       expect(dialog.type()).toContain('prompt');   
      
      // verify message of alert
      expect(dialog.message()).toContain('Please enter your name:');
      
      //Verify Default Input Value
      expect(dialog.defaultValue()).toContain('Harry Potter');

      // Click on OK Button with any value
      await dialog.accept('John');
    });
     // Click on Trigger an alert button
     await page.click("#promptBtn");

    // Verify message displayed after clicking on OK button
    await expect(page.locator('//p[@id="demo"]')).toHaveText('Hello John! How are you today?')

  });
