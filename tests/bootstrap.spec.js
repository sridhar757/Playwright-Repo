
const {test, expect}= require('@playwright/test')

test('bootstrap dropdown', async({page})=>{

    //await page.goto("https://react-bootstrap-v4.netlify.app/")

   // await page.goto("https://mdbootstrap.com/docs/standard/extended/multiselect/")

    await page.goto('https://www.jquery-az.com/tools/bs-icon-search.php')


    await page.locator("#navbarDropdown").click() //click on drop-down
/*
//using locator
   const options = page.locator("//ul/li/a[@class='dropdown-item']")

   // page.locator('u1>1i a')

    await expect(options).toHaveCount(10);

//using array

    const array = await page.$$("//ul/li/a[@class='dropdown-item']")

    await expect(array.length).toBe(10)
    */

    //select options from drop-down

    const options1= await page.$$("//ul/li/a[@class='dropdown-item']")

    for(let option of options1)
    {
        const value=await option.textContent();
        //console.log(values.trim()) or can use without trim - trim is used to remove unwanted white spaces
        if(value.trim().includes('Bulma') || value.trim().includes('CSS'))
        {
            await option.click();
            //break; - can use it if only to select single option , as  no need to check further options
        }

    }




})