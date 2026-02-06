const {test, expect} = require("@playwright/test")

test("VerifyErrMess", async({page}) => {

 await page.goto('https://login.xing.com/')
    await page.getByRole('textbox', { name: 'E-mail' }).fill('deep20june@gmail.com')
    await page.getByRole('textbox', { name: 'Password' }).fill('Deep@20june1234')
     await page.locator("//button[@type='submit']").click()
    const errMessage=await page.getByText('Your username or password is incorrect. Please try again.', { exact: true }).textContent()
   //console.log("Error Message  :"+errMessage)
   expect(errMessage.includes("incorrect")).toBeTruthy()
   expect(errMessage==="Your username or password is incorrect. Please try again.").toBeTruthy()  // exact match

}
) 
    