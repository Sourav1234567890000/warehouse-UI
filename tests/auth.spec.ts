import { test, expect } from '@playwright/test';
import { env } from 'node:process';

test('admin can log in successfully', async ({ page }) => {
    const adminPassword = env.EVAL_ADMIN_PASSWORD;

    expect(adminPassword, 'EVAL_ADMIN_PASSWORD must be loaded').toBeTruthy();

    page.on('requestfailed', (request) => {
        console.log('Request failed:', request.url());
        console.log('Failure:', request.failure()?.errorText);
    });

    page.on('console', (message) => {
        if (message.type() === 'error') {
            console.log('Browser error:', message.text());
        }
    });

    await page.goto('/login');

    await page.getByLabel('Username').fill('demo_admin');
    await page.getByLabel('Password').fill(adminPassword!);

    const loginResponsePromise = page.waitForResponse(
        response => response.url().includes('/api/token/'),
        { timeout: 15000 }
    );

    await page.getByRole('button', { name: 'Login' }).click();

    const response = await loginResponsePromise;

    console.log('Login API status:', response.status());
    console.log('Login API response:', await response.text());

    await expect(page).toHaveURL('/');
    await expect(page.getByText('User Management')).toBeVisible();
});
