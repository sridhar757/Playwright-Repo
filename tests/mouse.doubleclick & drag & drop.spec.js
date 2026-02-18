const {test,expect} = require('@playwright/test')

test('mouse double click action', async ({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/")


    const button = await page.locator("//button[text()='Copy Text']")

    await button.dblclick()

    const f2 = await page.locator('#field2')

    expect(f2).toHaveValue("Hello World!")

    //await page.waitForTimeout("2000")

    /*

    //for drag & drop 

    //first get the Source locator & then get the target locator - Store in a variable

    //aproach 1

    await variable.hover() //source  variable element

    await page.mouse.down()


    await variable.hover() //target variable element

    await page.mouse.up()

    //aproach 2

    await source variable element.dragTo(target variable element)


*/




    
})