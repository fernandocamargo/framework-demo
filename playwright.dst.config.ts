// Ultra-fast Playwright configuration for Deterministic Simulation Testing (`e2e/dst/`).
// Serves the pre-built `dist/` + deterministic `/api/*` backend via worker-scoped loopback HTTP
// servers with zero rebuild tax and zero Playwright `page.route()` IPC overhead on API calls.

import { defineConfig } from "@playwright/test";

const executable = (file: string | undefined) =>
  file ? { launchOptions: { executablePath: file } } : {};

export default defineConfig({
  forbidOnly: Boolean(process.env.CI),
  fullyParallel: true,
  projects: [
    {
      name: "chromium",
      use: { browserName: "chromium", ...executable(process.env.CHROMIUM) },
    },
    ...(process.env.WEBKIT || process.env.CI
      ? [
          {
            name: "webkit",
            use: {
              browserName: "webkit" as const,
              ...executable(process.env.WEBKIT),
            },
          },
        ]
      : []),
    ...(process.env.FIREFOX || process.env.CI
      ? [
          {
            name: "firefox",
            use: {
              browserName: "firefox" as const,
              ...executable(process.env.FIREFOX),
              headless: process.platform !== "linux",
            },
          },
        ]
      : []),
  ],
  reporter: process.env.CI ? [["github"], ["list"]] : "list",
  testDir: "e2e/dst",
  use: {
    reducedMotion: "reduce",
    trace: "retain-on-failure",
  },
});
