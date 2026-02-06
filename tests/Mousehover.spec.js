const{test, expect}= require('@playwright/test');
test('MouseHover testing',async({page})=>{
await page.goto('https://www.ebay.de/') ;
const electronics=page.locator('span:has-text("Elektronik")');
await electronics.hover();
await page.waitForTimeout(3000);
await page.getByText('Handys & Smartphones', { exact: true }).click()
await expect(page.locator('h1')).toHaveText('Handys & Smartphones');
//console.log (await Items.textContent()); 
});