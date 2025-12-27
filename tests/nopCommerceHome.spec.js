import { test } from '@playwright/test';
import { homePage } from '../pages/HomePage';

test('nopCommerceHomePage', async({page})=>{

    await page.goto('https://demo.nopcommerce.com/');

    const homePageObject = new homePage(page);    

})

test('NOPHomePage', async({page})=>{

await page.goto('https://demo.nopcommerce.com/');

//const gotonopHomePageObect = new gotonopHomePage(page);
const homePageObject = new homePage(page);

await page.locator('.ico-login').click();

await page.locator('#Email').fill('sramanareddy08@gmail.com');
await page.locator('#Password').fill('Prajay@123');
await page.locator('.button-1 login-button').click();

});




