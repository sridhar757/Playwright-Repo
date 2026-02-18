const {test,expect}= require('@playwright/test')

test('multi dropdown', async ({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/')

    //select multiple options from drop-down

    await page.selectOption('#colors',['Blue', 'Green'])

    //Assertions
    //check no of options in drop-down

    /*const options =await page.locator('#colors')
    await expect(options).toHaveCount(5);
    */

    //check no of options in drop-down using js array

    /*const options = await page.$$('#colors option')
   // console.log('No of options:',options.length)

    await expect(options.length).toBe(5);

    */

    //check presence of particular  option/value in  drop-down

    const content = await page.locator('#colors').textContent()

    await expect(content.includes('Blue')).toBeTruthy()

    await expect(content.includes('Black')).toBeFalsy()


    






})