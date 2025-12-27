import { test } from '@playwright/test';

import { homePage } from '../pages/HomePage'; 


test('demoblazeHomePage', async({page})=>{
    
   await page.goto('https://www.demoblaze.com/index.html');

   const homePageObject = new homePage(page);

   
   
})



test('gotoLoginPage', async ({page})=>{

      await page.goto('https://www.demoblaze.com/index.html');


   const homePageObject = new homePage(page); 

   await page.locator('#login2').click();
   await page.locator('#loginusername').fill('pavanol');
   await page.locator('#loginpassword').fill('test@123');
   //await page.getByText('Send message').click();
   //await page.locator('Log in').click();

   //await page.textContent('Send message').click();

   await page.locator("button[onclick='logIn()']").click(); //locator copied from cssselector hub


   
});






