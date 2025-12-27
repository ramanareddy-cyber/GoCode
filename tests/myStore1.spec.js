import { expect, test } from '@playwright/test';

test('MyStore1', async ({ page }) => {

    await page.goto('https://demo.nopcommerce.com/register');

    await page.waitForTimeout(5000);
    await expect('aria-labelledby="menu-1"').toBeEnabled();
    await expect('').toContain('Computers');



    //await news letter by get text


   // await expect('').toContain('')

    //await expect("div #small-searchterms").toBeChecked()

})