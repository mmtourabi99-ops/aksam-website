import { defineConfig } from "@playwright/test";

const baseURL = "http://127.0.0.1:8792";

export default defineConfig({
  testDir: "./tests",
  use: {
    baseURL,
    reducedMotion: "reduce",
    launchOptions: { executablePath: process.env.CHROMIUM_EXE },
  },
  webServer: {
    command: "wrangler dev --local --ip 127.0.0.1 --port 8792 --show-interactive-dev-session=false",
    url: baseURL,
    reuseExistingServer: false,
  },
});
