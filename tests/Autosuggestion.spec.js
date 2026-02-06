const{test, expect}= require("@playwright/test");
test('Autosuggestion test',async({page})=>{

await page.goto('https://google.com/')
   const acceptCookies = page.locator('button:has-text("Accept all")');
  try {
    if (await acceptCookies.isVisible()) {
      await acceptCookies.click();
    }
  } catch {}
   const searchbox=page.locator("//textarea[@id='APjFqb']").focus();
    await page.keyboard.type(' Playwright',{delay:200});
  
    await page.waitForSelector("//li[@role='presentation']");
    const suggestions= await page.$$("//li[@role='presentation']");
   
    for (let i=0;i<suggestions.length;i++)
    {

    const text=await suggestions[i].textContent();

     if (text.includes('testing'))
      {

       await suggestions[i].click();
        break;
     }        
    }
}
);
