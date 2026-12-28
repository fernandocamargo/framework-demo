import { checkDrift } from "@everything-dies/this-is-a-test/drift";
import { generatePlaywrightSpec } from "@everything-dies/this-is-a-test/generate";
import { lintExport } from "@everything-dies/this-is-a-test/privacy";
import { validateManifest } from "@everything-dies/this-is-a-test/schema";
import type { Journey } from "@everything-dies/this-is-a-test/schema";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import {
  existsSync,
  globSync,
  mkdtempSync,
  readFileSync,
  rmSync,
} from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";

import adapter from "../e2e/tiat.adapter.mjs";

void test("TIAT opt-in build, generation and drift detection", (t) => {
  const dir = mkdtempSync(path.join(tmpdir(), "stockroom-tiat-"));
  t.after(() => rmSync(dir, { force: true, recursive: true }));

  const build = (name: string, enabled: boolean) => {
    const out = path.join(dir, name);

    const env: NodeJS.ProcessEnv = {
      ...process.env,
      SENTRY_DSN: "",
      VITE_API_URL: "/api",
      VITE_MAPBOX_TOKEN: "pk.fixture",
    };

    delete env.TIAT_BRIDGE;

    if (enabled) Object.assign(env, { TIAT_BRIDGE: "1" });
    execFileSync(
      process.execPath,
      [
        "node_modules/vite/bin/vite.js",
        "build",
        "--outDir",
        out,
        "--emptyOutDir",
        "--logLevel",
        "error",
      ],
      { env, stdio: "pipe" },
    );

    return out;
  };

  const plain = build("plain", false);
  assert.equal(existsSync(path.join(plain, "recorder-manifest.json")), false);
  assert.doesNotMatch(
    readFileSync(path.join(plain, "index.html"), "utf8"),
    /<meta\s+name="recorder-build"/,
  );

  for (const file of globSync("**/*.{js,mjs}", { cwd: plain }))
    assert.doesNotMatch(
      readFileSync(path.join(plain, file), "utf8"),
      /data-tiat-(?:item|empty)/,
    );

  const staging = build("staging", true);

  const manifest = validateManifest(
    JSON.parse(
      readFileSync(path.join(staging, "recorder-manifest.json"), "utf8"),
    ),
  );

  assert.equal(manifest.schema, "tiat-manifest@1");
  assert.equal(manifest.app, "stockroom");
  assert.ok(manifest.routes["/products"]);
  assert.ok(manifest.routes["/products/bulk-price"]);
  assert.match(
    readFileSync(path.join(staging, "index.html"), "utf8"),
    /<meta\s+name="recorder-build"\s+content="[^"]+"/,
  );

  for (const file of globSync("src/**/*.{ts,tsx,js,jsx}", {
    exclude: (p) => p.includes("node_modules"),
  }))
    assert.doesNotMatch(
      readFileSync(file, "utf8"),
      /data-(?:flow-id|tiat-[\w-]+)/,
    );

  const flowId = "components/app/routes/products/routes/bulk-price:submit";
  const list = "components/app/routes/products:items";
  assert.ok(manifest.targets[flowId]);
  assert.ok(manifest.lists?.[list]);

  const journey: Journey = {
    id: "catalogue-review",
    provenance: {
      app: "stockroom",
      bridge: "dbatc@1",
    },
    schema: "tiat-journey@1",
    steps: [
      { id: "s1", op: "navigate", route: "/products" },
      {
        id: "s2",
        op: "waitFor",
        postIts: [
          { kind: "why-i-did-this", text: "Review the first product." },
        ],
        target: {
          aria: { name: "Lamp A", role: "heading" },
          confidence: "aria",
          within: {
            aria: { name: "", role: "listitem" },
            list,
            placement: "first",
          },
        },
      },
      {
        id: "s3",
        op: "waitFor",
        postIts: [
          { kind: "must-work-like-this", text: "Keep the form visible." },
        ],
        target: {
          aria: { name: "Bulk price change", role: "form" },
          confidence: "semantic",
          flowId,
        },
      },
    ],
    title: "Review the catalogue",
  };

  const findings = lintExport(journey);
  assert.deepEqual([...findings.blocking, ...findings.warnings], []);
  const generated = generatePlaywrightSpec(journey, { adapter });

  for (const header of [
    "journey",
    "recorded-build",
    "targets",
    "lists",
    "routes",
  ])
    assert.match(generated, new RegExp(`@tiat-${header}:`));
  assert.match(generated, /getByRole\("listitem"/);
  assert.match(generated, /\.first\(\)/);
  assert.match(generated, /Post-it \[why-i-did-this\]/);
  assert.match(generated, /Post-it \[must-work-like-this\]/);
  assert.doesNotMatch(generated, /data-(?:flow-id|tiat-item)/);

  const spec = {
    content: readFileSync("e2e/tiat-catalogue.spec.ts", "utf8"),
    path: "e2e/tiat-catalogue.spec.ts",
  };

  assert.deepEqual(checkDrift({ manifest, specs: [spec] }).errors, []);
  const changed = structuredClone(manifest);
  delete changed.targets[flowId];
  assert.ok(checkDrift({ manifest: changed, specs: [spec] }).errors.length > 0);
});
