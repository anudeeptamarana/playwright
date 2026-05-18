// const { test, expect } = require('@playwright/test');
// const { HomePage } = require('../pages/home.page');
// const { BusPage } = require('../pages/bus.page');

// const data = require('../node_modules/data/testData.json');



// test('Home page profile click', async ({ page }) => {
//   const home = new HomePage(page);
//   const bus = new BusPage(page);

//     test.beforeEach(() => {
//       home.homePage();
//     });  

//     //await home.homePage();
//     await expect(page).toHaveTitle("Book Bus Tickets Online at Lowest Fare, Upto ₹500 off On Bus Booking | AbhiBus");
   
//     await home.city(data.trips[0].from,data.trips[0].to);

//     await home.dateMethod();

//     await home.searchClick();
//     await bus.lessPrice();
//     await page.waitForTimeout(6000);


// });


const { test, expect } = require('@playwright/test');
const { HomePage } = require('../pages/home.page');
const { BusPage } = require('../pages/bus.page');

const data = require('../node_modules/data/testData.json');

let home;
let bus;

test.beforeEach(async ({ page }) => {
  home = new HomePage(page);
  bus = new BusPage(page);

  await home.homePage();
});

test('Home page profile click', async ({ page , request}) => {

  // ✅ Title validation
  await expect(page).toHaveTitle(
    "Book Bus Tickets Online at Lowest Fare, Upto ₹500 off On Bus Booking | AbhiBus"
  );

  // ✅ Using test data correctly
  await home.city(data.trips[0].from, data.trips[0].to);

  await home.dateMethod();

  await home.searchClick();

  await bus.lessPrice();

  // ✅ Replace hard wait
  await page.waitForLoadState('networkidle');

  // const response = await request.get('https://reqres.in/api/users?page=2');

  // expect(response.status()).toBe(200);

  // const body = await response.json();
  // expect(body.data.length).toBeGreaterThan(0);
  
  // console.log("✅ API Data Count:", body.data.length);


  

});

  

test.afterEach(async ({}, testInfo) => {
  console.log(`✅ Finished: ${testInfo.title}`);
});
