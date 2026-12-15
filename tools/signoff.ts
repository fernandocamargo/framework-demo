// Local pre-merge signoff runner: builds `dist/` ONCE with fixture env, serves it in-process,
// and runs static gates, unit tests, blazing-fast DST matrices/explorer, and Playwright E2E
// without redundant rebuilds or CI overload.
//
// Usage:
//   npm run signoff                     # check:static + test:unit + single build + DST + Chromium E2E
//   SIGNOFF_FULL=1 npm run signoff      # also runs test:framework + perf:gate
//   SIGNOFF_NO_BUILD=1 npm run signoff  # reuse existing dist/

import { spawn } from "node:child_process";
import { existsSync, readFileSync, statSync } from "node:fs";
import { createServer } from "node:http";
import type { Server } from "node:http";
import type { AddressInfo } from "node:net";
import path from "node:path";
import { performance } from "node:perf_hooks";

import { isRecord } from "../src/helpers/message/index.ts";

const root = path.resolve(import.meta.dirname, "..");
const distDir = path.join(root, "dist");

const MIME = new Map<string, string>([
  [".css", "text/css; charset=utf-8"],
  [".html", "text/html; charset=utf-8"],
  [".js", "text/javascript; charset=utf-8"],
  [".json", "application/json; charset=utf-8"],
  [".mjs", "text/javascript; charset=utf-8"],
  [".png", "image/png"],
  [".svg", "image/svg+xml"],
  [".woff2", "font/woff2"],
]);

const FIXTURE_ENV = {
  ...process.env,
  SENTRY_DSN: "",
  VITE_API_URL: "/api",
  VITE_MAPBOX_TOKEN: "pk.fixture",
};

const isAddressInfo = (
  value: AddressInfo | null | string | undefined,
): value is AddressInfo => Boolean(value && isRecord(value) && "port" in value);

const runStep = async (
  label: string,
  command: string,
  args: string[],
  env = process.env,
) => {
  const started = performance.now();
  process.stdout.write(`\n▸ ${label}\n`);

  const status = await new Promise<number>((resolve, reject) => {
    const child = spawn(command, args, {
      cwd: root,
      env,
      stdio: "inherit",
    });

    child.on("error", reject);
    child.on("close", (code) => resolve(code ?? 1));
  });

  const elapsed = ((performance.now() - started) / 1000).toFixed(2);

  if (status !== 0) {
    process.stderr.write(`✗ ${label} failed (${elapsed}s)\n`);
    process.exit(status);
  }

  process.stdout.write(`✓ ${label} (${elapsed}s)\n`);

  return Number(elapsed);
};

const startStaticServer = async (): Promise<{
  server: Server;
  url: string;
}> => {
  const cache = new Map<string, { body: Buffer; type: string }>();

  const server = createServer((req, res) => {
    const url = new URL(req.url ?? "/", "http://127.0.0.1");
    let target = path.join(distDir, decodeURIComponent(url.pathname));

    if (
      !target.startsWith(distDir) ||
      !existsSync(target) ||
      statSync(target).isDirectory()
    )
      target = path.join(distDir, "index.html");

    let cached = cache.get(target);

    if (!cached) {
      cached = {
        body: readFileSync(target),
        type: MIME.get(path.extname(target)) ?? "application/octet-stream",
      };
      cache.set(target, cached);
    }

    res.writeHead(200, { "content-type": cached.type });
    res.end(cached.body);
  });

  const port = await new Promise<number>((resolve) => {
    server.listen(0, "127.0.0.1", () => {
      const address = server.address();
      resolve(isAddressInfo(address) ? address.port : 5181);
    });
  });

  return { server, url: `http://127.0.0.1:${port}` };
};

const totalStarted = performance.now();

const timings: { elapsed: number; label: string }[] = [
  {
    elapsed: await runStep("Static checks (21 gates)", "npm", [
      "run",
      "check:static",
    ]),
    label: "check:static",
  },
  {
    elapsed: await runStep("Pure unit & framework runtime tests", "npm", [
      "run",
      "test:unit",
    ]),
    label: "test:unit",
  },
];

if (process.env.SIGNOFF_FULL === "1")
  timings.push({
    elapsed: await runStep("Framework compiler tests", "npm", [
      "run",
      "test:framework",
    ]),
    label: "test:framework",
  });

const needsBuild =
  process.env.SIGNOFF_NO_BUILD !== "1" ||
  !existsSync(path.join(distDir, "index.html"));

if (needsBuild)
  timings.push({
    elapsed: await runStep(
      "Fixture production build (once)",
      "npm",
      ["run", "build"],
      FIXTURE_ENV,
    ),
    label: "build",
  });

timings.push({
  elapsed: await runStep("DST contract matrices & seeded explorer", "npx", [
    "playwright",
    "test",
    "--config",
    "playwright.dst.config.ts",
    "--project=chromium",
  ]),
  label: "dst",
});

const { server, url } = await startStaticServer();

try {
  timings.push({
    elapsed: await runStep(
      "Browser E2E suite (reusing built dist/)",
      "npx",
      ["playwright", "test", "--project=chromium"],
      { ...process.env, E2E_URL: url },
    ),
    label: "e2e",
  });
} finally {
  server.close();
}

if (process.env.SIGNOFF_FULL === "1")
  timings.push({
    elapsed: await runStep("Render-cycle performance gate", "npm", [
      "run",
      "perf:gate",
    ]),
    label: "perf:gate",
  });

const total = ((performance.now() - totalStarted) / 1000).toFixed(2);

process.stdout.write("\n=== Local Signoff Passed ===\n");

for (const { elapsed, label } of timings)
  process.stdout.write(`  ${label.padEnd(18)} ${elapsed.toFixed(2)}s\n`);

process.stdout.write(`  ${"TOTAL".padEnd(18)} ${total}s\n`);
