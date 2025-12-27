/*

import { test } from '@playwright/test';

test('FindNoofElements', async ({ page }) => {

   await page.goto('https://demoblaze.com/');

   await page.waitForTimeout(5000);

   await page.getByRole('link', {name: 'Laptops'}).click();

   await page.waitForTimeout(5000);

   const linkA = await page.$$('.hrefch')

   for (const link of linkA)
   {
      const linktext = await link.textContent()

      console.log(linktext);

   }

   const linksB= await page.$$("#tbodyid h5")

   for(const link of linksB)
   {
      const linktext = await link.textContent()
      console.log(linktext);
   }


   const linkC = await page.$$('#tbodyid #article')
   console.log('The output of linkc' + linkC)
   for(const link of linkC)
   {
      const linktext = await link.textContent()
      console.log(linktext)

   }

})

*/




import { test } from '@playwright/test';

test('FindNoofElements', async ({ page }) => {

  await page.goto('https://demoblaze.com/');

   await page.waitForTimeout(5000);
  
  
   //await expect(page.locator('#tbodyid')).toBeVisible();
   //await page.waitForSelector('div.card-block p#article');


   //Locate all the products displayed on the home page

   const links = await page.$$('.hrefch');
   // const links = await page.$$('h5');  //by using this we will get some other headings also
   //const links1 = await page.$$("//div[@id='tbodyid']/div/div/div/h5")   //parent to child traverse x path // getting all prices
   //const links1 = await page.$$('//*[@id="tbodyid"]/div[5]/div/div/h5')   //selector hub  xpath   //getting specific price only

   const links1 = await page.$$("//div[@id='tbodyid']/div/div/div/h5")
   //const laptop =  page.locator('//a[3]');     // .click(); //to click on loptop option in category
   //const links2 = page.selectOption('cat').onclick="byCat('notebook')".click();

   //laptop.click();


   //const links3 = await page.$$('/html[1]/body[1]/div[5]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/h4[1]/a[1]');
   //const links3 = await page.$$("h4.card-title a");

   for (const link of links) {
      const linktext = await link.textContent()
      console.log(linktext)
   }
   for (const link of links1) {
      const linktext = await link.textContent()

      console.log(linktext);
   }

   await page.waitForTimeout(5000);

})















































