import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';

test('Invalid Login', async ({ page }) => {

  const login = new LoginPage(page);

  await login.navigate();

  await login.login(
      'wronguser',
      'wrongpass'
  );

  await expect(
      page.locator('[data-test="error"]')
  ).toBeVisible();
});