import { expect, test } from '@playwright/test'

test('AmazonSell', async ({ page }) => {

    await page.goto('https://www.amazon.in/');
    await page.locator('#nav-xshop-container').isVisible();

    await expect(page.locator('//li[contains(@class, "nav-li")][3]')).toContainText('Sell');
    await page.locator('//li[contains(@class, "nav-li")][3]').click();
    await page.waitForTimeout(5000);


    await expect(page.locator('//li[contains(@class, "nav-li")][4]')).toContainText("Bestsellers").click();
    await page.waitForTimeout(5000);

    await expect(page.locator('//li[contains(@class, "nav-li")][5]')).toContainText('Mobiles');
    await page.waitForTimeout(5000);


    await expect(page.locator('//li[contains(@class, "nav-li")][6]')).toContainText("Today's Deals");
    await page.waitForTimeout(5000);

    await expect(page.locator('//li[contains(@class, "nav-li")][7]')).toContainText('Customer Service');
    await page.waitForTimeout(5000);

    await expect(page.locator('//li[contains(@class, "nav-li")][8]')).toContainText('Prime');
    await page.waitForTimeout(5000);

    await expect(page.locator('//li[contains(@class, "nav-li")][9]')).toContainText('New Releases');
    await page.waitForTimeout(5000);

    await expect(page.locator('//li[contains(@class, "nav-li")][10]')).toContainText('Amazon Pay');
    await page.waitForTimeout(5000);

    await expect(page.locator('//li[contains(@class, "nav-li")][11]')).toContainText('Electronics');
    await page.waitForTimeout(5000)

    await expect(page.locator('//li[contains(@class, "nav-li")][12]')).toContainText('Fashion');
    await page.waitForTimeout(5000)

    await expect(page.locator('//li[contains(@class, "nav-li")][13]')).toContainText('Home & Kitchen');
    await page.waitForTimeout(5000)

    await expect(page.locator('//li[contains(@class, "nav-li")][14]')).toContainText('Books');
    await page.waitForTimeout(5000)

    await expect(page.locator('//li[contains(@class, "nav-li")][15]')).toContainText('Computers');
    await page.waitForTimeout(5000)


});