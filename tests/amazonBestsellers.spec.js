import { test, expect } from '@playwright/test';


test('AmazonBestseller', async ({page})=>{

    await page.goto('https://www.amazon.in/');

    await expect(page.locator('//li[contains(@class, "nav-li")][4]')).toBeVisible();

    await page.locator('//li[contains(@class, "nav-li")][4]').click();   //to get particular element

    await expect(page.locator('#CardInstanceoXktw1i-uxYvFWd8qrCl3A')).toHaveCount();


    await page.waitForTimeout(5000)

    await page.locator('//li[contains(@class, "nav-li")]')  // to get all 
        //await expect(page.locator('#CardInstanceoXktw1i-uxYvFWd8qrCl3A')).



    /*
    const elements = await page.$$('#CardInstanceoXktw1i-uxYvFWd8qrCl3A');

    for( const link of elements)
    {
        const linktext = await link.linktext()
        console.log(linktext)
    }

*/

})