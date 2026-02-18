const{test, expect }=require('@playwright/test')
test('select drop-down', async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/")

    // direct methods available for select tag
    // multiple options available but selecting one option or multiple drop-down selection at a time
    //multiple ways to select option in drop-down
    //getting the drop-down element & using one function/method named "selectOption"

    // await page.locator("#country").selectOption({label : 'India'}); //label/ visible text

    //await page.locator("#country").selectOption("India");  //visible text

    //await page.locator("#country").selectOption({value : 'uk'}) //by using value

    //await page.locator("#country").selectOption({index : 3}) // by using index

    //await page.selectOption("#country", 'India') //by text

    //Assertions
    //1 count total no of options in drop-down - Approach 1
//first need to capture all options from drop-down into a variable

     /*   const options = await page.locator('#country option') //page.locator - will return all the options in drop-down
        expect(options).toHaveCount(10)   

        */

    //2 check no of options in drop-down  - Approach 2
    //$$ - used to return elements/options in the form of array & length is a keyword/attribute for counting no of drop-down options

    //const totaloptions= page.$$('#country option')

    //console.log("no of options:", (await totaloptions).length)


    //expect((await totaloptions).length).toBe(10)

    //check presence of value in drop-down - Approach 1
    //textContent is a function used to return all the options

   /*const content  = await page.locator('#country').textContent() // it will return the text  of the locator in string format
   await expect(content.includes('India')).toBeTruthy();  */


     //check presence of value in drop-down - Approach 2
    /*
     const options = await page.$$('#country option')
        let status = false;
     for (const option of options){
        let value =await option.textContent()
        if(value.includes('France'))
        {
            status = true;
            break;
        }
     }
     expect(status).toBeTruthy();
     */

     //select option from drop-down using loop
     const options = await page.$$('#country option')
     for (const option of options){
        let value =await option.textContent()
        if(value.includes('France'))
        {
            await page.selectOption("#country", value);
            break;
        }
    }



    await page.waitForTimeout(5000);
    

})