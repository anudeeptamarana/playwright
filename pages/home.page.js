// class HomePage {
//   constructor(page) {
//     this.page = page;
//     this.dep=page.locator("//input[@placeholder='Leaving From']")
//     this.dest=page.getByPlaceholder("Going To")
//     this.date=page.getByPlaceholder("Onward Journey Date");
//     this.pickedDate=page.getByRole('button', { name: '28' })
//     this.searchButton=page.getByRole('button', { name: 'Search' })

//   }

//   async homePage(){
//     await this.page.goto("https://www.abhibus.com/")

//   }

//   async city(dep,dest) {
//       await this.dep.fill(dep);
//       await this.page.keyboard.press('Enter');
//       await this.dest.fill(dest);
//       await this.page.keyboard.press('Enter');


//   }
//   async dateMethod(){
//     await this.date.click();
//     //await this.page.pause(); // 🧊 UI freezes here
//     //await this.page.pickeddate.click();
    
//     await this.pickedDate.click();

//   }
//   async searchClick() {

//     await this.searchButton.click();

//   }

// }

// module.exports = { HomePage };
const { expect } = require('@playwright/test');

class HomePage {
  constructor(page) {
    this.page = page;
    this.dep = page.locator("//input[@placeholder='Leaving From']");
    this.dest = page.getByPlaceholder("Going To");
    this.date = page.getByPlaceholder("Onward Journey Date");
    this.pickedDate = page.getByRole('button', { name: '28' });
    this.searchButton = page.getByRole('button', { name: 'Search' });
  }

  async homePage() {
    await this.page.goto("https://www.abhibus.com/");

    // ✅ Validate URL
    await expect(this.page).toHaveURL("https://www.abhibus.com/");

    // ✅ Validate important element visible
    await expect(this.dep).toBeVisible();
  }

  async city(dep, dest) {
    await this.dep.fill(dep);
    await this.page.keyboard.press('Enter');

    // ✅ Validate departure value
  //  await expect(this.dep).toHaveValue(dep);

    await this.dest.fill(dest);
    await this.page.keyboard.press('Enter');

    // ✅ Validate destination value
  //  await expect(this.dest).toHaveValue(dest);
  }

  async dateMethod() {
    await this.date.click();

    // ✅ Validate calendar opened (basic check)
    await expect(this.pickedDate).toBeVisible();

    await this.pickedDate.click();

    // ✅ Validate date field is filled
    await expect(this.date).not.toHaveValue('');
  }

  async searchClick() {

    // ✅ Validate button visible & enabled
    await expect(this.searchButton).toBeVisible();
    await expect(this.searchButton).toBeEnabled();

    await this.searchButton.click();

    // ✅ Validate navigation after search
    await expect(this.page).toHaveURL(/search|bus|results/);
  }
}

module.exports = { HomePage };
