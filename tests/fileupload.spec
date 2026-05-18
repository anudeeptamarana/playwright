// When Upload Button Opens System Dialog
// If clicking a button opens file chooser: JavaScript
// const [fileChooser] = await Promise.all([
//   page.waitForEvent('filechooser'),
//   page.click('#uploadBtn')
// ]);

// await fileChooser.setFiles('file.txt'); Will select files after Dialog 



Direct File Upload (Most Common)
Use setInputFiles() on <input type="file">
JavaScript
await page.locator('#upload').setInputFiles('path/to/file.txt');






import { test, expect } from '@playwright/test';

test('file upload example', async ({ page }) => {
  await page.goto('https://example.com/upload');

  // Upload file
  await page.locator('input[type="file"]').setInputFiles('test-data/file.txt');
});
``



