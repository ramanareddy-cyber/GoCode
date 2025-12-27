import { test, expect } from '@playwright/test'


test('Amazon', async({page})=>{
    await page.goto('https://www.amazon.in/');

    //await page.waitForTimeout(40000);

    await page.locator('#nav-hamburger-menu').click();
    await page.waitForTimeout(5000);

    //await expect(locator('#hmenu-content'))
    //await page.locator('aria-labelledby="Trending"').isEnabled();

    const links = await page.$$('#hmenu-content');

    await page.waitForTimeout(5000)

    //await (expect page.locator("#hmenu-content")).toHaveCount();

    //await  expect (locator('#hmenu-content')).toHaveCount();

    //await expect(page.locator('#hmenu-content')).toHaveText('Trending');

    //await page.waitForTimeout(5000)


    //await page.locator('#Bestsellers').toHaveText()
    //toHaveText.click()

    await page.waitForTimeout(5000);

    for(const link of links)
    {
        const linktext = await link.textContent()
        console.log(linktext)
    }

    
    //await page.waitForTimeout(5000)


     const linkA = await page.$$('#CardInstance8mMt5UTf_vQ9OdXzwrfzhQ');
     await page.locator('#CardInstance8mMt5UTf_vQ9OdXzwrfzhQ').count();


    await page.waitForTimeout(5000);

    for ( const link of linkA)
    {
        const linktext =  await link.textContent()
        console.log(linktext)
    }




})