const {test,expect} = require('@playwright/test')

test('hidden drop-down', async ({page})=>{
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login",{timeout :100000,waitUntil:'domcontentloaded'})

   // await page.waitForURL("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")


    await page.locator("//input[@name='username']").fill('Admin')

    await page.locator("//input[@name='password']").fill('admin123')

    await page.locator("//button[text()=' Login ']").click()

    await page.locator("//span[text()='PIM']").click()

    await page.locator("(//div[text()='-- Select --'])[2]").click()

    //waiting for options

   // page.waitForTimeout(3000);
    //capturing all options
    const options= await page.$$("//div[@role='option']/span")

    for(let option of options)
    {
       const value = await option.textContent()
        //console.log(value)

        if(value.includes('Automaton Tester'))
        {
            await option.click();

          
            await expect(option).toHaveText('Automaton Tester')

            break;
        }
    }
                await page.waitForTimeout(5000)



})