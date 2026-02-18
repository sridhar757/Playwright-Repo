const {test, expect} = require('@playwright/test')

test('keyboard', async({page})=>{

    await page.goto('https://gotranscript.com/text-compare')

    //await page.locator("//textarea[@name='text1']").fill('welcome')

    await page.fill("//textarea[@name='text1']","welcome")
    //Using keyboard class - -> Certain methods r avilable - Press,down,up

    //ctrl+a

    await page.keyboard.press('Control+A') //for combination of two keys(ctrl+a) , can use press method 

    //ctrl+c

    await page.keyboard.press('Control+C')

    //tab or delete or backspace

    await page.keyboard.down('Tab') //for single key to press - using down method

    await page.keyboard.up('Tab') //to release the key

    //ctrl+v

    await page.keyboard.press('Control+V')

})