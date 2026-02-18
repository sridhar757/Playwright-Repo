import{test,expect} from '@playwright/test'

test('Multiple',async ({page})=>{

    await page.goto('https://demoblaze.com/')

    page.waitfore

    const links=await page.$$("//div[@id='tbodyid']//h4/a");

    for(const link of links){

        const linktext= link.textContent();
        console.log(linktext);

    }

})