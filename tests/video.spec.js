import {test, expect} from '@playwright/test'

test('video', async({page})=>{
//set configuration on playwright.config.js 
    await page.goto('https://demoblaze.com/')

    await page.locator('#loginusername').fill('pavanol')

    await page.locator('#loginpassword').fill('test@123')

    await page.locator("//button[text()='Log ins']").click()




})