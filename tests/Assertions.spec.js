import{test,expect} from "@playwright/test"

test('assertions', async({page})=>{

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

    await expect(page).toHaveURL("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

    await expect(page).toHaveTitle("OrangeHRM")

    const logo=page.getByAltText("company-branding")

    await expect(logo).toBeVisible()
    //to be enabled or to be disabled
    const input = page.getByPlaceholder("Username")
    await expect(input).toBeEnabled()



    

    

})