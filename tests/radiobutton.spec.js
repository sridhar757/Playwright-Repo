import{test, expect} from '@playwright/test'

test('radio', async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/')

    //radio button - can use either direct check or using locator

   await page.locator("#male").check()

   // await page.check("#male")

    await expect(page.locator("#male")).toBeChecked()

expect(await page.locator("#male").isChecked()).toBeTruthy();

expect(await page.locator("#female").isChecked()).toBeFalsy();



})