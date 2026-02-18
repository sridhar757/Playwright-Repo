
import{test,expect} from '@playwright/test'

test("checkbox", async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/")

    //await page.locator("//input[@id='sunday']").check()

    await page.check("//input[@id='sunday']")

    await expect(page.locator("//input[@id='sunday']")).toBeChecked(); //this wil check element is checked or not

 /*   const checked = page.locator("//input[@id='sunday']").isChecked(); //isChecked will return true or false
    expect(checked).toBeTruthy(); */  //here we are expecting true

    await expect(page.locator("//input[@id='monday']")).not.toBeChecked(); //verification for unselect the checkbox 

    await page.waitForTimeout(5000);

    //selecting multiple checkboxes - will create one array & store xpath for the elements/locators

    const multiplecheckboxlocators = ["//input[@id='sunday']", "//input[@id='monday']", "//input[@id='saturday']"];

    //once it is stored in an array, using enhanced for loop , will read each locator one by one & find the locator using page fixtire & perform action on it

    for(const locator  of multiplecheckboxlocators){

        await page.locator(locator).check();

    }
// unselect the selected checkboxes - whichever checkboxes selected those one's need to uncheck - By using if condition

        for(const locator  of multiplecheckboxlocators){

            if(await page.locator(locator).isChecked()) //ischecked - conditional methos will check whether it is checked or not

        await page.locator(locator).uncheck();

    }

    


})