import { test } from '@playwright/test';
test('Add Employee', async ({ page }) => {

   await login.login(
      'Admin',
      'admin123'
   );

   await page.getByText('PIM').click();

   await page.getByText('Add Employee').click();

   await page.locator(
      'input[name="firstName"]'
   ).fill('John');

   await page.locator(
      'input[name="lastName"]'
   ).fill('Smith');

   await page.getByRole(
      'button',
      { name: 'Save' }
   ).click();
});