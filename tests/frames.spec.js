const {test,expect} = require("@playwright/test")

//iframe is an element in which external pages r embedded (tag name - frame/iframe)

test('frames/iframes', async ({page})=>{

await page.goto("https://ui.vision/demo/webtest/frames/")

//cannot handle it directly - switch to that frame & can handle the elements

//Two approaches
//1st approach - Using frame object
//By using frame,can capture the frame element & then can interact with the elements - Using "url" or if "name" is present , can pass the "name" attribute

//total frames

const allframes= await page.frames() //return all frames into a variable

//It will return array of frames
console.log("No of frames:",allframes.length)

//1st approach - Using name or url

//const frame1= await page.frame('name') //if name is present

//const frame1=await page.frame({url:'https://ui.vision/demo/webtest/frames/frame_1.html'}) //need to pass the embedded element link

//await frame1.fill("//input[@name ='mytext1']", 'sample')

//2nd approach - Using framelocator

const frame2=await page.frameLocator("//frame[@src='frame_1.html']").locator("//input[@name ='mytext1']")

await frame2.fill('vans')




})

