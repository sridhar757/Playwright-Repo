import {test, expect} from '@playwright/test'

test('trace', async({page})=>{
//set configuration on playwright.config.js & tracing can view defaultly under test results folder

//After configuration - need to take trace file path folder & execute the command in terminal as : "npx playwright show-trace test-results\tracing-trace-chromium\trace.zip"
    await page.goto('https://demoblaze.com/')

    await page.locator(" //a[text()='Log in']").click()


    await page.locator('#loginusername').fill('pavanol')

    await page.locator('#loginpassword').fill('test@123')

    await page.locator("//button[text()='Log in']").click()

    await page.locator(" //a[text()='Samsung galaxy s6']").click()

    await page.locator(" //a[text()='Add to cart new']").click()
    




})