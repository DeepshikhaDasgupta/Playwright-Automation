const {test, expect} = require("@playwright/test")
test.use({viewport:{width:1266, height:585}})
test('verify login page' , async ({page}) => {
    await page.goto('https://login.xing.com/')
    await page.getByRole('textbox', { name: 'E-mail' }).fill('deep20june@gmail.com')
    await page.getByRole('textbox', { name: 'Password' }).fill('Deep@20june')
    await page.locator("//button[@type='submit']").click()
     await expect(page).toHaveURL(/xing.com/)
    //await page.screenshot({path: './screenshots/homepage.png'})
    await page.getByAltText('Deepshikha Dasgupta').click()
    await page.getByText('Log out').click()
    await page.waitForTimeout(3000)
    await expect(page).toHaveURL(/logout/) // contains text log out
    console.log(await page.viewportSize().width)
    console.log(await page.viewportSize().height)

    
   
    //await page.screenshot({path: './screenshots/login.png'})
   

    
}

)