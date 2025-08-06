module.exports = {
  preset: 'jest-playwright-preset',
  testEnvironment: './jest.environment.js',
  testMatch: ['**/__tests__/**/*.e2e.test.ts'],
  setupFilesAfterEnv: ['./test-utils/setup.ts'],
  coverageDirectory: 'coverage',
  collectCoverage: true,
  collectCoverageFrom: ['src/**/*.{ts,tsx}', '!src/**/*.d.ts'],
  coverageReporters: ['text', 'lcov'],
};