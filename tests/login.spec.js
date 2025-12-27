import {test} from '@playwright/test';

test('login', async ({page}) =>{

    await page.goto('https://demoblaze.com/');
    await page.locator('#login2').click();
    await page.locator('#loginusername').fill('pavanol');
    await page.locator('#loginpassword').fill('test@123');
   // await page.locator("type=button").click();
    //await page.locator('button[onclick="log In()"]').click();
    //await page.locator('button[onclick="logIn()"]').click();
    await page.locator("//button[normalize-space()='Log in']").click();


    //await page.locator('.btn btn-primary').click();

    //await page.locator('[type="button"]').click();
    //await page.locator('(type="button")').click();

    await page.locator('#itemc').click();


    await page.waitForTimeout(5000);


})

