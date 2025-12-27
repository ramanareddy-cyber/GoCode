import { test } from '@playwright/test';

test('MyStore', async ({ page }) => {

    await page.goto('https://demo.nopcommerce.com/register');

    await page.waitForTimeout(5000);


    /*

    const linkA = await page.$$('#menu-1');

    for( const link of linkA)
    {
        const linktext = await link.textContent()
        console.log(linktext)
    }


    */

    //menu__link


    const linkA = await page.$$('.menu__link');

    for (const link of linkA) {
        const linktext = await link.textContent()
        console.log(linktext)
    }

    const radio = await page.locator('#gender-male')
    //radio.isEnabled
    radio.click();

    await page.waitForTimeout(10000)

    await page.locator('#FirstName').fill('Madhu')

    await page.waitForTimeout(10000)

    await page.locator('#LastName').fill('Ramana')

    await page.waitForTimeout(10000)

    await page.locator('#Email').fill('sramanareddy08@gmail.com')
    //console.log(locator)

    //await page.waitForTimeout(20000)


    await page.locator('#Company').fill('Infosys')
    //await page.getByText('Company name:').fill('Infosys')
    await page.waitForTimeout(10000)

    await page.locator('NewsLetterSubscriptions_0__IsActive').isChecked();

    await page.waitForTimeout(5000)

    await page.locator('Password').isEnabled().click();



    await page.locator('#Password').fill('Test@123');

    await page.waitForTimeout(5000)

    await page.locator('#ConfirmPassword').isEnabled().click();


    await page.locator('#ConfirmPassword').fill('Test@123');

    await page.waitForTimeout(5000)
    await page.locator('#register-button').isEnabled();

    await page.waitForTimeout(5000)

    await page.locator('#register-button').click()

    await page.waitForTimeout(5000)





    //await page.waitForTimeout(10000);




})