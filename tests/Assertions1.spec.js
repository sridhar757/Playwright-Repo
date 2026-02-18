import{test,expect} from "@playwright/test"
import { text } from "stream/consumers"

test('assertions', async({page})=>{

await page.goto("https://qahmis.digicure.ai/#/authentication/login")
//radio/checkbox - tobechecked() method
const radio=page.locator("#mat-radio-2-input")
await expect(radio).toBeChecked()

const signin= page.locator("button[class='btn btn-common']")
await expect(signin).toHaveAttribute("type", "submit")

const text = page.locator("//h5[@class='oxd-text oxd-text--h5 orangehrm-login-title']")
//await expect(text).toHaveText("Login") (or) 

//hard assertions will use only expect function where as soft assertions will use expect.sfot function
// hard assertions - if any one assertion fail, it will terminate the total code 
// soft assertion - if any one assertion fail, it will execute further rest of assertions without termination
expect.soft(text).toHaveText("Login")

}
)