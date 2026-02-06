const{test, expect}= require("@playwright/test");
test('Multiple Browser Contexts Test',async({browser})=>{

// Create first browser context and page    
const context1=await browser.newContext();
const page1=await context1.newPage();
await page1.goto('https://www.google.com/');
 const acceptCookies1 = page1.locator('button:has-text("Accept all")');
  try {
    if (await acceptCookies1.isVisible()) {
      await acceptCookies1.click();
    }
  } catch {}
const title1=await page1.title();
await page1.waitForTimeout(3000);
await expect(title1).toBe('Google');
await page1.locator('textarea[name="q"]').fill('Playwright multiple tabs example');
await page1.keyboard.press('Enter');
await page1.waitForTimeout(3000);
 const pagepromise = context1.waitForEvent('page');
 await page1.locator('text=Playwright Tutorial - YouTube').click();
 const page2 = await pagepromise;  
 await page2.waitForLoadState();
 const title2=await page2.title();
 console.log('Title of second tab is '+title2);
 await expect(title2).toContain('YouTube');
 await context1.close();
});     



  

