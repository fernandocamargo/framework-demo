// The end-to-end run serves the production build and intercepts external data requests.
// CHROMIUM, WEBKIT and FIREFOX may name browser executables already on the machine; without
// them Playwright uses the browsers it installed (`npx playwright install chromium webkit firefox`).
// E2E_URL points at an existing server.

import { defineConfig } from "@playwright/test";

const url = process.env.E2E_URL ?? "http://localhost:5181";

const executable = (path: string | undefined) =>
  path ? { launchOptions: { executablePath: path } } : {};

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
            // Headed Firefox under Xvfb crashes (SIGSEGV in its content process) when the Maps
            // page stays busy while the seismic catalogue is held. The layout test holds it, so
            // it runs in Chromium and WebKit until a Firefox or Playwright fix.
            testIgnore: ["observatory-layout.spec.ts"],
            use: {
              browserName: "firefox" as const,
              ...executable(process.env.FIREFOX),
              // Headless Firefox on Linux refuses WebGL, so the live map needs a display there.
              headless: process.platform !== "linux",
            },
          },
        ]
      : []),
  ],
  reporter: process.env.CI ? [["github"], ["list"]] : "list",
  testDir: "e2e",
  use: { baseURL: url, trace: "retain-on-failure" },
  webServer: process.env.E2E_URL
    ? undefined
    : {
        command: "npm run build && npm run preview",
        // The fixture build: the app's API is the fixture backend the tests answer at /api.
        env: { VITE_API_URL: "/api", VITE_MAPBOX_TOKEN: "pk.fixture" },
        reuseExistingServer: false,
        timeout: 120_000,
        url,
      },
});
