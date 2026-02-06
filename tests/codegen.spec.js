import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.linkedin.com/uas/login?session_redirect=https%3A%2F%2Fwww.linkedin.com%2Ffeed%2F');
  await page.getByRole('textbox', { name: 'Email or phone' }).click();
  await page.getByRole('textbox', { name: 'Email or phone' }).fill('Deep@20june');

  await page.getByRole('textbox', { name: 'Email or phone' }).fill('Deep20june',{delay:200});
  await page.getByRole('textbox', { name: 'Email or phone' }).click();
  await page.getByRole('textbox', { name: 'Email or phone' }).fill('Deep20june@gmail.com');
  await page.getByRole('textbox', { name: 'Email or phone' }).press('Tab');
  await page.getByRole('textbox', { name: 'Password' }).fill('Deep@20june');
  await page.getByRole('button', { name: 'Sign in', exact: true }).click();
  await page.getByRole('menuitem', { name: 'Profile viewers' }).click();
  await page.getByTestId('global-alerts-actions-1').click();
});