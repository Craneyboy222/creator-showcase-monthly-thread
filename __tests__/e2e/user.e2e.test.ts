import { test, expect } from '@playwright/test';

test.describe('User Features', () => {
  test('should create a new thread', async ({ page }) => {
    await page.goto('/login');
    await page.fill('#email', 'testuser@example.com');
    await page.fill('#password', 'Password123');
    await page.click('button[type="submit"]');
    await page.goto('/threads');
    await page.click('button#create-thread');
    await page.fill('#title', 'New Thread Title');
    await page.click('button[type="submit"]');
    const threadTitle = await page.textContent('.thread-title');
    expect(threadTitle).toContain('New Thread Title');
  });

  test('should post a comment on a post', async ({ page }) => {
    await page.goto('/threads/1/posts/1');
    await page.fill('#comment', 'This is a test comment');
    await page.click('button[type="submit"]');
    const commentText = await page.textContent('.comment');
    expect(commentText).toContain('This is a test comment');
  });
});