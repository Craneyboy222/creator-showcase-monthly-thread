import { test, expect } from '@playwright/test';

test.describe('Authentication', () => {
  test('should register a new user', async ({ page }) => {
    await page.goto('/register');
    await page.fill('#username', 'testuser');
    await page.fill('#email', 'testuser@example.com');
    await page.fill('#password', 'Password123');
    await page.click('button[type="submit"]');
    const successMessage = await page.textContent('.success');
    expect(successMessage).toContain('Registration successful');
  });

  test('should login with registered user credentials', async ({ page }) => {
    await page.goto('/login');
    await page.fill('#email', 'testuser@example.com');
    await page.fill('#password', 'Password123');
    await page.click('button[type="submit"]');
    await page.waitForSelector('.dashboard');
    const dashboardText = await page.textContent('.dashboard');
    expect(dashboardText).toContain('Welcome testuser');
  });
});