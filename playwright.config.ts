import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  workers: 4,
  retries: 0,
  reporter: [["list"], ["json", { outputFile: "test-results/results.json" }]],
  use: {
    baseURL: process.env.PORTFOLIO_URL || "http://127.0.0.1:4321",
    headless: true,
  },
  webServer: process.env.PORTFOLIO_URL
    ? undefined
    : {
        command: "npm run preview -- --port 4321 --ignore-lock",
        url: "http://127.0.0.1:4321",
        reuseExistingServer: !process.env.CI,
      },
});
