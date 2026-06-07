import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';

test('Invalid Login', async ({ page }) => {

    const login = new LoginPage(page);

    await login.navigate();

    await login.login(
        'wrong',
        'wrong'
    );

    await expect(
        page.getByText('Invalid credentials')
    ).toBeVisible();
});