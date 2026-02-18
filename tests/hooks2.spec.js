const {test,expect} = require('@playwright/test')

let page;

//for beforeEach/afterEach/beforeall/afterall(hooks concept) - cannot use directly page fixture 

//from bowser fixture, can create page instance

//Instead of creating page fixture multiple times, can create as one & refer it in all tests

//beforeEach - before every test - it will execute

//afterEach - After each test - it will execute

//beforeAll - Only at the starting execution of the test 

//afterAll - Only after execution of all the tests


test.beforeEach(async({browser})=>{

    page=await browser.newPage() //newpage method will create new page & this page(common page) will refer in all tests

    await page.goto("https://www.demoblaze.com/")

    //Login

    await page.locator('#login2').click()

    await page.locator('#loginusername').fill('pavanol')

    await page.locator('#loginpassword').fill('test@123')

    await page.locator("//button[text()= 'Log in']").click()


})

test.afterEach(async()=>{  //no need to create browser fixture & page instance as we already created it

        //Logout

    await page.locator("//a[@id='logout2']").click()



})

test('Home page', async()=>{

    //Home Page

    const products = await page.$$('.hrefch')

    expect(products).toHaveLength(9)

})

test('product cart', async () =>{

    //Add Product to cart

    await page.locator("//a[text()='Samsung galaxy s6']").click()

    await page.locator("//a[text()='Add to cart']").click()

    //Validate alert msg using window handler

    page.on('dialog', async dialog =>{ //wtever dialog is appearing, that we r capturing into this variable(dialog)

        expect(dialog.message()).toContain("Product added.")

        await page.accept()


    })

    

}

)