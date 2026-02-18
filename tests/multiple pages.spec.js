import{test, expect, chromium} from '@playwright/test'

test('Handle pages/Windows', async()=>{

    //launch the browser

    const browser = await chromium.launch()

    //Using browser, can create context
    const context=await browser.newContext()

    //Using context, can create a new page

    const page1 =  await context.newPage()

    const page2= await context.newPage()

    const allpages = await context.pages()

    console.log("No of pages:",allpages.length)

    await page1.goto("https://www.demoblaze.com/")

    await expect(page1).toHaveTitle('STORE')

    await page2.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

    await expect(page2).toHaveTitle('OrangeHRM')


    

})
