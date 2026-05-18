const { test, expect } = require('@playwright/test');

test('handle iframe', async ({ page }) => {

  await page.goto('https://the-internet.herokuapp.com/iframe');

  // Switch to iframe
  const frame = page.frameLocator('#mce_0_ifr');

  // Interact inside iframe
  
await frame.locator('body').click();

  await page.keyboard.press("Control+A");
  await page.keyboard.press("Delete");
  await page.fill('Hello from Playwright');

  // Verify
  await expect(frame.locator('body')).toHaveText('Hello from Playwright');
});
