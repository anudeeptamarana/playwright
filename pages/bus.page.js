// class BusPage {
//   constructor(page) {
//     this.page = page;
//     this.price=page.locator("//span[text()='Price']")
    
   

//   }

//   async lessPrice(){
    
//     await this.price.waitFor({ state: 'visible' });
//     await this.price.click();

//     const busName= await this.page.locator("//div/h5[@class='title']").all();

//     const timings=await this.page.locator("//div[@class='text-sm col auto']/span").all()
//     let j=10

//     for(let i=10;i<20;i++)
        
//         console.log(await busName[i].textContent()+ " = "+await timings[j].textContent()+" - "+await timings[j+1].textContent());
//         j+=2;

//     }
// }
// module.exports = { BusPage };
const { expect } = require('@playwright/test');

class BusPage {
  constructor(page) {
    this.page = page;
    this.price = page.locator("//span[text()='Price']");
  }

  async lessPrice(){

    // ✅ Validate price button visible
    await this.price.waitFor({ state: 'visible' });
    await expect(this.price).toBeVisible();

    await this.price.click();

    // ✅ Validate URL or page change after sorting (generic check)
    await expect(this.page).toHaveURL(/search|bus|results/);

    const busName = await this.page.locator("//div/h5[@class='title']").all();
    const timings = await this.page.locator("//div[@class='text-sm col auto']/span").all();

    // ✅ Validate data is present
    expect(busName.length).toBeGreaterThan(0);
    expect(timings.length).toBeGreaterThan(0);

    let j = 10;

    for (let i = 10; i < 20; i++) {

        // ✅ Validate each bus name is not empty
        const name = await busName[i].textContent();
        expect(name).not.toBeNull();
        expect(name.trim().length).toBeGreaterThan(0);

        // ✅ Validate timings exist
        const dep = await timings[j].textContent();
        const arr = await timings[j+1].textContent();

        expect(dep).not.toBeNull();
        expect(arr).not.toBeNull();

        console.log(name + " = " + dep + " - " + arr);

        j += 2;
    }
    
  
  
// ✅ API call here (CORRECT PLACE)


  }
}

module.exports = { BusPage };