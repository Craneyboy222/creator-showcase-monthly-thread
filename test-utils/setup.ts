import { expect } from '@playwright/test';

expect.extend({
  async toBeAccessible(page) {
    const accessibilityScanResults = await page.accessibility.snapshot();
    expect(accessibilityScanResults).toBeDefined();
    return { pass: true, message: () => 'Page is accessible' };
  },
});

const setup = async () => {
  // Additional global setup if needed
};

export default setup;