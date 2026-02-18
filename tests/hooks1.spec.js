const {test,expect} = require('@playwright/test')

test('login', async({page})=>{

    await page.goto("https://www.demoblaze.com/")

    //Login

    await page.locator('#login2').click()

    await page.locator('#loginusername').fill('pavanol')

    await page.locator('#loginpassword').fill('test@123')

    await page.locator("//button[text()= 'Log in']").click()

    //Home Page

    const products = await page.$$('.hrefch')

    expect(products).toHaveLength(9)

    //Logout

    await page.locator("//a[@id='logout2']").click()


})

test('product cart', async ({page}) =>{

    await page.goto("https://www.demoblaze.com/index.html")

    //Login 

    await page.locator('#login2').click()

    await page.locator('#loginusername').fill('pavanol')

    await page.locator('#loginpassword').fill('test@123')

    await page.locator("//button[text()= 'Log in']").click()

    //Add Product to cart

    await page.locator("//a[text()='Samsung galaxy s6']").click()

    await page.locator("//a[text()='Add to cart']").click()

    //Validate alert msg using window handler

    page.on('dialog', async dialog =>{ //wtever dialog is appearing, that we r capturing into this variable(dialog)

        expect(dialog.message()).toContain("Product added.")

        await page.accept()


    })

    //Logout

    await page.locator("//a[@id='logout2']").click()

    




}

)