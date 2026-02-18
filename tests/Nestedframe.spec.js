const {test,expect} = require('@playwright/test')
const { url } = require('inspector')

test('nested frame', async ({page})=>{

    await page.goto("https://ui.vision/demo/webtest/frames/")

    const frame3=await page.frame({url:'https://ui.vision/demo/webtest/frames/frame_3.html'})

    await frame3.locator("//input[@name='mytext3']").fill('three')

    //await frame1.fill("locatorelement", 'value')

    //return array of frames - currently only 1 frame
const childframe=frame3.childFrames() //return the frames which r avilable in frame3

console.log( childframe.length)

//childframe is a array variable & index starts from zero

//await childframe[0].locator("(//div[@class='AB7Lab Id5V1'])[1]").check()









})