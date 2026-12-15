// Worker-scoped Playwright test fixture for Deterministic Simulation Testing (DST).
// Boots one in-process LoopbackSimulator per worker serving the unmodified `dist/` build + `/api/*`,
// seals all non-loopback network traffic, determinizes Math.random, and attaches global invariants.

import { test as base, expect } from "@playwright/test";

import { picture } from "../../src/clients/dummyjson/fixtures.ts";
import { attachInvariants } from "./invariants.ts";
import type { InvariantMonitor } from "./invariants.ts";
import { createBrowserRandomScript, Prng, readSeed } from "./prng.ts";
import { LoopbackSimulator } from "./simulator.ts";

export type DstFixtures = {
  invariants: InvariantMonitor;
  prng: Prng;
  seed: number;
  sim: LoopbackSimulator;
};

type WorkerFixtures = {
  workerSim: LoopbackSimulator;
};

export const test = base.extend<DstFixtures, WorkerFixtures>({
  invariants: async ({ page }, use) => {
    const monitor = attachInvariants(page);
    await use(monitor);
  },

  page: async ({ context, page, seed, workerSim }, use, testInfo) => {
    await context.clearCookies();
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.addInitScript(createBrowserRandomScript(seed));

    // Hermetic seal: serve fixture SVG for placeholder pictures and abort all other external hosts.
    await page.route("https://placehold.co/**", (route) =>
      route.fulfill({ body: picture, contentType: "image/svg+xml" }),
    );
    await page.route(
      (url) =>
        url.hostname !== "127.0.0.1" &&
        url.hostname !== "localhost" &&
        url.hostname !== "placehold.co",
      (route) => route.abort(),
    );

    await use(page);

    if (testInfo.status !== testInfo.expectedStatus) {
      const summary = workerSim
        .tape()
        .map(
          (entry) =>
            `  #${entry.id} ${entry.method} ${entry.path} [cookie=${entry.cookie || "none"}] -> ${entry.status} (${entry.outcome})`,
        )
        .join("\n");

      await testInfo.attach("dst-replay.txt", {
        body: `SEED=${seed} npx playwright test --config playwright.dst.config.ts ${JSON.stringify(testInfo.file)}\n\nTape:\n${summary}\n`,
        contentType: "text/plain",
      });
    }
  },

  prng: async ({ seed }, use) => {
    await use(new Prng(seed));
  },

  seed: async ({ browserName: _ }, use, testInfo) => {
    // Combine configured SEED with a stable hash of the test title so parallel tests get distinct
    // deterministic streams while `SEED=<n>` replays any test identically.
    const baseSeed = readSeed();
    let hash = baseSeed;

    for (let index = 0; index < testInfo.title.length; index++)
      hash = (Math.imul(hash, 31) + testInfo.title.charCodeAt(index)) >>> 0;

    await use(process.env.SEED ? baseSeed : hash);
  },

  sim: async ({ workerSim }, use) => {
    workerSim.reset();
    await use(workerSim);
  },

  workerSim: [
    async ({ browserName: _ }, use) => {
      const simulator = new LoopbackSimulator();
      await simulator.start();

      try {
        await use(simulator);
      } finally {
        await simulator.stop();
      }
    },
    { scope: "worker" },
  ],
});

export { expect };
