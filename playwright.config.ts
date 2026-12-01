//This file tells Playwright how to run your tests — timeouts, browsers, retries, reporters, traces, screenshots, videos, and other execution settings.


import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  timeout: 180 * 1000, // 180s to accommodate UAT latency and 60s login rate-limit cooldowns
  expect: {
    timeout: 15 * 1000,
  },
  testDir: "./tests",
  fullyParallel: true,
  retries: process.env.CI ? 2 : 0,
  workers: 1,
  reporter: [
    ["list"], // Detailed console output
    //['line'],                         // One-line progress output
    //['dot'],                          // Minimal console output
    ["html", { open: "never", outputFolder: "reports" }], // HTML Report
    //['json', { outputFile: 'reports/results.json' }], // JSON Report
    ["junit", { outputFile: "reports/results.xml" }], // JUnit XML Report
    ["./utils/CustomReporter.ts"], // Custom reporter
    [
      "allure-playwright",
      {
        outputFolder: "allure-results",
        environmentInfo: {
          Environment: process.env.TEST_ENVIRONMENT ?? "Clone UAT",
          "Application URL":
            process.env.WEB_APP_URL ??
            "https://cpc-portal-cloned.prm-uat.com",
          Browser: "Google Chrome",
          "Automation Framework": "Playwright",
          "Operating System":
            process.platform === "win32" ? "Windows" : process.platform,
        },
      },
    ], // Allure Report
  ],
  use: {
    trace: "on-first-retry",
    screenshot: "only-on-failure",
    video: "retain-on-failure",
    headless: !!process.env.CI,
    viewport: { width: 1280, height: 720 }, // Set default viewport size for consistency
    ignoreHTTPSErrors: true, // Ignore SSL errors if necessary
    permissions: ["geolocation"], // Set necessary permissions for geolocation-based tests
  },
  grep: /@master/,
  projects: [
    {
      name: "Smoke",
      use: { ...devices["Desktop Chrome"], channel: "chrome" },
    },
    /*
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    }
    */
  ],
})