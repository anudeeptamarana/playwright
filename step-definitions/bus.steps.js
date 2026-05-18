const { Given, When, Then, setDefaultTimeout } = require('@cucumber/cucumber');
const { chromium } = require('playwright');
const { HomePage } = require('../pages/home.page');
const { BusPage } = require('../pages/bus.page');
const { expect } = require('@playwright/test');


setDefaultTimeout(60000); // ✅ FIX


let browser, page, home, bus;

Given('User is on homepage', async function () {
  browser = await chromium.launch({ headless: false });
  page = await browser.newPage();

  home = new HomePage(page);
  await home.homePage();
});

When('User enters {string} and {string}', async function (from, to) {
  await home.city(from, to);
});

When('User selects journey date', async function () {
  await home.dateMethod();
});

When('User clicks search', async function () {
  await home.searchClick();
});

Then('Bus results should be displayed', async function () {
  bus = new BusPage(page);

  const results = page.locator("//div/h5[@class='title']");
  await expect(results.first()).toBeVisible();

  
  await bus.lessPrice();


  await browser.close();
});
