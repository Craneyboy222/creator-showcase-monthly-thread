import { mockUserData, mockThreadData, mockPostData, mockCommentData } from './mocks';

export const createUserFixture = async (page) => {
  await page.goto('/register');
  await page.fill('#username', mockUserData.username);
  await page.fill('#email', mockUserData.email);
  await page.fill('#password', mockUserData.password);
  await page.click('button[type="submit"]');
};

export const createThreadFixture = async (page) => {
  await page.goto('/threads');
  await page.click('button#create-thread');
  await page.fill('#title', mockThreadData.title);
  await page.click('button[type="submit"]');
};

export const createPostFixture = async (page) => {
  await page.goto('/threads/1');
  await page.click('button#create-post');
  await page.fill('#title', mockPostData.title);
  await page.fill('#description', mockPostData.description);
  await page.click('button[type="submit"]');
};

export const createCommentFixture = async (page) => {
  await page.goto('/posts/1');
  await page.fill('#comment', mockCommentData.content);
  await page.click('button[type="submit"]');
};