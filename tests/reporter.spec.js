 import {test, expect} from '@playwright/test'

 //for in-bulit reports , can 


 test('reporter', async({page})=>{

    await page.goto("https://www.demoblaze.com/")

    await expect(page).toHaveTitle('STORE')

   // await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

    //await expect(page).toHaveTitle('OrangeHRM')



 })