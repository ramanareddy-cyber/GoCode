
import { test } from '@playwright/test';

test('MyTours', async({page})=>{

    await page.goto('https://www.tui.co.uk/');

    await page.waitForTimeout(10000);

    const text1 = await page.locator("departure-airport").isEnabled    //fill('#LN')
    const text3 = await page.locator("")
    const text2 = await page.locator("#LCY").isChecked();

    







})



