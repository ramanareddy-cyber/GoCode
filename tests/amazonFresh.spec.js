import { expect, test } from '@playwright/test'

test('AmazonFresh', async ({ page }) => {

    await page.goto('https://www.amazon.in/');

    await page.locator("//div[@id='nav-main']//li[1]").click();

    await page.waitForTimeout(5000)

    // await page.locator('a-section _store-subnav-desktop_style_subnav-content-container__rA2OY').isEnabled();

    ///await expect(locator).toContainText()
    //await expect(page.('').toContainText('Past Purchases');
    //await expect(page.getByRole("navigation")).toContainText('Past Purchases').click();
    //await page.getByRole('navigation').textContent('Past Purchases').click();
    // we can use getby text also

    // await page.getByText('Past Purchases').click();  

    // or 

    await page.getByRole('link', { name: 'Past Purchases' }).click();
    //await page.pause();  // if we use pause command no need to run in debug mode.
    await expect(page.locator('#a-popover-content-1')).isVisible();
    //await page.waitForTimeout(5000);

    await page.click('button[aria-label="Close"]');








    //  const linkS = await page.getByText('Past Purchases');



    /*    for(const link of linkS)
        {
            const linktext = await link.getByText
            console.log(linktext)
        }

*/
    //  //div[@id='nav-main']//li[1] -- write xpath manually 



})