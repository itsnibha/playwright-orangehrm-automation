import { test } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';

test('Valid Login', async ({ page }) => {

    const login = new LoginPage(page);

    await login.navigate();

    await login.login(
        'Admin',
        'admin123'
    );

    await login.verifyDashboard();
});