const{test,expect}= require("@playwright/test")

test("verify dropdown", async({page}) => {
await page.goto("https://www.facebook.com/")
await page.getByRole('button', { name: 'Create new account' }).click()
await expect(page).toHaveURL(/login/)
await page.getByRole('textbox', { name: 'First name' }).fill("Deep")
await page.getByRole('textbox', { name: 'Surname' }).fill("1234")
await page.locator('#day').selectOption({label:'1'})
})