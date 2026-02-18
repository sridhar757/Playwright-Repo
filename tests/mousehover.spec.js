const {test,expect} = require('@playwright/test')


test('mouse hover', async({page})=>{

    await page.goto('https://demo.opencart.com/')

    const desktop = page.locator("//a[text()='Desktops']")

     const mac1= page.locator("//a[text()='Mac (1)']") 

     //or use this xpath - //div/ul/li/a[text()='Mac (1)']

     //mouse hover - hover is used for mouse hover actions

     await desktop.hover()

     await mac1.hover()


})