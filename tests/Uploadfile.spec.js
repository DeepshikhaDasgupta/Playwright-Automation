/*const{test,expect} = require('@playwright/test');

test('File Upload Test', async({page})=>{
    // Step 1: Navigate to the file upload page
    await page.goto('https://gmail.com');
    await page.getByRole('textbox', { name: 'Email or phone' }).fill('deep20june@gmail.com');
    await page.locator('//span[text()="Next"]').click();
    await page.getByRole('textbox', { name: 'Enter your password' }).fill('Deep@20june');
    await page.locator('//span[text()="Next"]').click();
    await page.waitForTimeout(5000); // Wait for login to complete
    await page.getByRole('button', { name: 'Compose' }).click();
    await page.getByRole('textbox', { name: 'Message Body' }).fill('Please find the attached file.');
      
});*/