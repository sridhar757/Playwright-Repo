const { test, expect } = require("@playwright/test")

test('Mouse Right click/Context click action', async({page})=>{

    await page.goto("https://swisnl.github.io/jQuery-contextMenu/demo.html")

    const rightclickbutton =page.locator("//span[text()='right click me']")

    //normal click

   // await page.click(rightclickbutton)

    //right click action

    await rightclickbutton.click({button: 'right'})  //we should pass the parameter as "button" & type of action "right/left/middle"

   // await page.waitForTimeout(20000)


})