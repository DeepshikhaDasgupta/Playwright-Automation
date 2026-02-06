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
 await page1.waitForTimeout(3000);
 const title1=await page1.title();
 await expect(title1).toBe('Google');   
 //await expect(page1).toHaveTitle('Example Domain');
 //await context1.close(); 

// Create second browser context and page
 
  const context2=await browser.newContext();
  const page2=await context2.newPage();   
  await page2.goto('https://www.wikipedia.org/');
   const acceptCookies2 = page2.locator('button:has-text("Accept all")');
  try {
    if (await acceptCookies2.isVisible()) {
      await acceptCookies2.click();
    }
  } catch {}
    const title2=await page2.title();
    await page2.waitForTimeout(3000);
    await context2.close();
   
});

