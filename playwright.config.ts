import { defineConfig, devices } from '@playwright/test';
import { TestOptions } from './tests/my-test';
/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig<TestOptions>({
  testDir: './tests',
  timeout: 25 * 1000, //This is the same as the default PW test time out: 30 seconds
  expect: {timeout: 7000}, //expect default is 5s
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: [
    ['html', {title: "Steves custom HTML report"}],
    ['junit', {outputFile: './test-results/test-results.xml'}],
    ['allure-playwright']
],
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('')`. */
    baseURL: 'http://www.edgewordstraining.co.uk/',
    actionTimeout: 5000,
    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on', //For debugging, get a trace file if the test is retrying (due to previous failiure)
    //headless: false, //All projects are now run headed - equivalent to CLI --headed flag
    screenshot: 'on-first-failure', //If a test fails capture a screenshot for the report
    video: 'off', //Trace files are more useful than videos - but if you want one, change to 'on'
    launchOptions: {slowMo: 500}, //Puts a pause of 1.5s between each Playwright step
    testIdAttribute: 'data-cy', // Change the default data-testid attribute. https://playwright.dev/docs/locators#locate-by-test-id
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'],
        person: 'John'
       },
      //testMatch: /test-\d+/

    },

    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'],
        person: 'Jane'
       },
    },

    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },

    /* Test against mobile viewports. */
    {
      name: 'Mobile Chrome',
      use: { ...devices['Pixel 7'], headless: false },
    },
    {
      name: 'Mobile Safari',
      use: { ...devices['iPhone 12'], headless: false },
    },

    /* Test against branded browsers. */
    //Need to ensure these are installed in the target system environment
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});
