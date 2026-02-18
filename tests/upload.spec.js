const {test,expect} = require('@playwright/test')
const path = require('path')

test('single upload', async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/')

    //upload single file

    await page.waitForSelector("(//input[@type='file'])[1]")

    const upload =await page.locator("(//input[@type='file'])[1]")

    await upload.click()

    // setInputFiles - method is used to upload single/multiple files

    await upload.setInputFiles('D:\\Playwright\\tests\\Upload files\\ebill application.pdf'

    )
})


//upload multiple files

test.only('multiple files', async ({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/")

    const multiple = await page.locator("//input[@id='multipleFilesInput']")

    await multiple.click()

    await multiple.setInputFiles([path.resolve('tests/Upload files/ebill application.pdf'),path.resolve('tests/Upload files/vidyut_notice_application.pdf')])

    await page.waitForTimeout(3000)
})
