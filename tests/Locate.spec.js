//const { default: test, expect } = require("@playwright/test");

// const {test,expect} = require('@playwright/test')
 // or

import {test,expect} from '@playwright/test'

test('locate',async ({page})=>{

    await page.goto('https://demoblaze.com/')
// await page.locator('locator').click() or await page.click('locator');

//used property of element as locator

    await page.locator('id=login2').click()

//await page.click('id=login2')
//css type
//page.locator('#loginusername').fill('pavan')
//page.fill('#loginusername','pavan')
page.type('#loginusername','pavan')

await page.fill("input[id='loginpassword']",'User@123')

//xpath

await page.click("//button[@onclick='logIn()']")

//verify visibility of element - first need to capture & then apply an visible assertion to it

const logoutlink = await page.locator("//a[@id='logout2']")

expect(logoutlink).toBeVisible();

//await expect(logoutlink).toBeVisible()

await page.close()




})