

const {test,expect} = require('@playwright/test')

test('datepicker', async ({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/')

    //fill the date using manually type & enter

    await page.fill("#datepicker", '03/11/2024')


    await page.waitForTimeout(5000)

    const month = "march"
    const year = "2025"
    const date ="22"

    await page.click('#datepicker')

    while(true){

        const currentmonth =page.locator('.ui-datepicker-month').textContent()

        const currentyear = page.locator('ui-datepicker-year').textContent()

        if(currentmonth == month && currentyear == year){}


    }




})