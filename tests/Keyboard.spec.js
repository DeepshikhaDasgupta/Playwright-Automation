const{test, expect}= require("@playwright/test")
test('Keyboard events test',async({page})=>{

     // Step 1: go to Google homepage
    /*await page.goto('https://google.com/');
    const searchbox=page.locator("//textarea[@id='APjFqb']");

     // Step 2: Accept cookies if prompted
    const acceptCookies = page.locator('button:has-text("Accept all")');
  try {
    if (await acceptCookies.isVisible()) {
      await acceptCookies.click();
    }
  } catch {}

    await searchbox.fill('Playwright testing');
    await page.waitForTimeout(2000);
    await page.keyboard.press('ArrowDown');
    await page.waitForTimeout(2000);
    await page.keyboard.press('ArrowDown');  
    await page.waitForTimeout(2000);
    await page.keyboard.press('Enter');
    */
   await page.goto('https://google.com/')
   const acceptCookies = page.locator('button:has-text("Accept all")');
  try {
    if (await acceptCookies.isVisible()) {
      await acceptCookies.click();
    }
  } catch {}
   const searchbox=page.locator("//textarea[@id='APjFqb']").focus();
    await page.keyboard.type(' Playwright testing',{delay:200});
    await page.keyboard.down("Shift");
    await page.keyboard.press('ArrowLeft');
    
    for(let i=0;i<'testing'.length;i++){
        await page.keyboard.press("ArrowLeft");
    }
    await page.keyboard.up("Shift");
    await page.keyboard.press('Backspace');
    await page.keyboard.type('Automation');
    await page.keyboard.press('Enter');
});     