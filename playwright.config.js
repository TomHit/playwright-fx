const { defineConfig, devices } = require("@playwright/test");
require("dotenv").config();

const env = process.env.ENV || "qa";

let baseURL;

if (env === "prod") {
  baseURL = process.env.BASE_URL_PROD;
} else if (env === "staging") {
  baseURL = process.env.BASE_URL_STAGING;
} else {
  baseURL = process.env.BASE_URL_QA;
}

console.log("Running tests on ENV:", env);
console.log("Base URL:", baseURL);

module.exports = defineConfig({
  testDir: "./tests",

  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,

  reporter: "html",
  globalSetup: require.resolve("./global.setup"),
  use: {
    baseURL: baseURL,
    storageState: "storageState.json",
    headless: false,
    screenshot: "only-on-failure",
    video: "retain-on-failure",
    trace: "on-first-retry",
  },

  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
});
