import {test, expect} from '@playwright/test'

//to take screenshot automatically without any customizing the sepcific test code - config in playwright.config.json - Use --> screenshot as "on/off/only-on-failure"

test('page screenshot', async({page})=>{

    //await page.waitForURL("https://demo.opencart.com/")

    await page.goto('https://ggogle.in/')

    //if not specify the path - it will defaultly save in project - folder path

    await page.screenshot({path:'tests\\screenshots\\'+Date.now()+'_Homepage.png'})

})

test('full page screenshot', async({page})=>{

    await page.goto('https://demo.opencart.com/')


    await page.screenshot({path:'D:/Playwright/tests/screenshots'+Date.now()+'Fullpage.png',fullPage:true})


})

test.only('Element screenshot', async({page})=>{

    await page.goto('https://ggogle.in/')

    

   // await page.locator(("//button[text()='Request a Demo']").screenshot({path:'tests\screenshots'+Date.now()+'godaddy.png'}))

const button = page.locator("//button[text()='Join Now']")

await expect(button).toBeVisible()

await button.screenshot({
  path: `tests/screenshots/${Date.now()}_godaddy.png`
})



})


