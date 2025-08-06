import { test, expect } from '@playwright/test';

test('User can register and login', async ({ page }) => {
  await page.goto('http://localhost:3000/register');
  await page.fill('#username', 'testuser');
  await page.fill('#email', 'test@example.com');
  await page.fill('#password', 'password123');
  await page.click('text=Register');
  await expect(page).toHaveURL('http://localhost:3000/login');

  await page.fill('#email', 'test@example.com');
  await page.fill('#password', 'password123');
  await page.click('text=Login');
  await expect(page).toHaveURL('http://localhost:3000/home');
});

// Additional e2e tests for thread creation, post/comment interaction, etc.
