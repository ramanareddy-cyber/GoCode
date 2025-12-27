import { expect, test } from '@playwright/test';

test('AmazonMXPlayer', async ({page})=>{

await page.goto('https://www.amazon.in/');


///await expect(locator).toContainText() 
//await page.locator('#nav-xshop').textContent('MX Player')
//await expect('#nav-xshop').toContain('MX Player')

await expect(page.locator('#nav-xshop')).toBeVisible();


//await page.locator('MX Player').click();

//await expect(locator).toContainText('MX Player').click();   (//li[contains(@class,'nav-li')])[2]
//await expect(page.locator('//li[contains(@class, "nav-li")][2] ')).toHaveText('MX Player');  // (or)

await expect(page.locator('//li[contains(@class, "nav-li")][2] ')).toHaveClass('nav-li');




})