const{test,expect} = require('@playwright/test')

test('autosuggestion', async ({page})=>{

 //await page.waitForSelector('https://www.redbus.in')

 await  page.goto('https://www.redbus.in')

await page.locator("//div[text()='To']").click()

await page.locator("#srcDest").fill('delhi')

//need to check - how to capture exactly all matching delhi autosuggestion drop-down

await page.waitForSelector("//div[contains(@class,'listItem___9a15c0 ')]/div[@class='leftListCont___9ce83f']/div[@class='leftContent___42c26c']/div[2]")

const fromcityoptions = await page.$$("//div[contains(@class,'listItem___9a15c0 ')]/div[@class='leftListCont___9ce83f']/div[@class='leftContent___42c26c']/div[2]")

for(const Option of fromcityoptions)
{

    const value =await Option.textContent()
   console.log(value)
   /*

   if(value.includes('Bangalore'))
   {
    await Option.click()
    break;
   }

   */
}


}
)