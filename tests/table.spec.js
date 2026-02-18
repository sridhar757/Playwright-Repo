const {test,expect} = require('@playwright/test')

test('table', async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/')

    const table =await page.locator("#productTable") //return the table & store in a variable

    //total no of columns & rows - to be checked

    const columns=page.locator("thead tr th") //it will return the multiple columns (th tags) (header elements)

    console.log(await columns.count())

    expect(await columns.count()).toBe(9)

    const rows=page.locator("tbody tr")

    console.log(await rows.count())

    await rows.count()

    //Select checkbox for product4

    const matchedRow =rows.filter({has:page.locator('td'), hasText:'Smartwatch'})

    await matchedRow.locator("(//input[@type='checkbox'])[11]").check()

    //select multiple products using re-usable function

    await selectproduct(rows,page,'Smartphone')
    await selectproduct(rows,page,'Laptop')



})

async function selectproduct(rows,page,name)
    {

        const matchedrows=rows.filter({has:page.locator('td'), hasText: name})

        await matchedrows.locator("//table//input[@type='checkbox']").check();

    }
    