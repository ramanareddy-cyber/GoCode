import {test} from '@playwright/test';

 test('Thursday', async({page})=>{

    await page.goto('https://www.irctc.co.in/nget/train-search')
    await page.waitForTimeout(5000)

    await page.goto('https://demoblaze.com/')
    await page.waitForTimeout(5000)

    await page.goto('https://www.apsrtconline.in/oprs-web/guest/home.do?h=1')
    await page.waitForTimeout('5000')

    await page.goto('https://www.redbus.in/')
    await page.waitForTimeout(5000)

    await page.goto('https://www.youtube.com/')
    await page.waitForTimeout(5000)

});


