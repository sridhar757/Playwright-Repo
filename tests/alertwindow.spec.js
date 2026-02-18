const { test, expect } = require("@playwright/test")

//skip - keyword to skip the particular test block 

test.skip("dialogue window", async ({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/")

    //to handle dialog/alert window  handle- enable alert handling

    //enabling alert handling - Automatically trigger whenever alert window is open on webpage

    //'dialog' - keyword , async - keyword & we receive it in another variable called 'dialog' representing an dialog box or alert window


    page.on('dialog', async dialog =>{ //dialog window handler block

        expect(dialog.type()).toContain('alert')
        expect(dialog.message()).toContain('I am an alert box!')
        await dialog.accept()

    })

})

    test.skip("confirm window", async ({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/")

    page.on('dialog', async dialog =>{

        expect(dialog.type()).toContain('confirm')
        expect(dialog.message()).toContain('Press a button!')
        await dialog.accept() //close dialog using "Ok" button
        //await dialog.dismiss() ////close dialog using "Cancel" button
    })
    await page.locator("//button[@id='confirmBtn']").click()

    // await page.click("//button[@id='confirmBtn']")

    await expect(page.locator("//p[@id='demo']")).toHaveText('You pressed OK!')

})





