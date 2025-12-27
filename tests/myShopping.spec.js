import { expect, test } from '@playwright/test';

test('MyShopping', async ({ page }) => {

    await page.goto('https://www.amazon.in/');

    await page.waitForTimeout(100000)

    const linkA = await page.$$('.menu__link');       


    for (const link of linkA) 
        {
        const linktext = await link.textContent()
        console.log(linktext)
    }


    /*
    await page.locator('div #navbar-main').isEnabled();
    const main = await page.$$('div #nav-main').

    for (const link of main) {
        const linktext = await link.linktext()
        console.log(linktext)


    }

*/




})