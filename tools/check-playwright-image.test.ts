import assert from "node:assert/strict";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";

import {
  extractImageVersions,
  verifyWorkflows,
} from "./check-playwright-image.ts";

export const withFixture = (
  packageVersion: string,
  workflows: Record<string, string>,
  run: (pkgPath: string, workflowsDir: string) => void,
) => {
  const dir = mkdtempSync(join(tmpdir(), "pw-image-check-"));
  const pkgPath = join(dir, "package.json");

  writeFileSync(
    pkgPath,
    JSON.stringify({ devDependencies: { "@playwright/test": packageVersion } }),
  );

  for (const [name, content] of Object.entries(workflows))
    writeFileSync(join(dir, name), content);

  try {
    run(pkgPath, dir);
  } finally {
    rmSync(dir, { force: true, recursive: true });
  }
};

export const assertNoErrors = (pkgPath: string, dir: string) => {
  assert.deepEqual(verifyWorkflows(pkgPath, dir), []);
};

export const checkMatching = () => {
  withFixture(
    "1.65.2",
    {
      "ci.yml": "image: mcr.microsoft.com/playwright:v1.65.2-noble\n",
      "flake-hunt.yml": "image: mcr.microsoft.com/playwright:v1.65.2-noble\n",
    },
    assertNoErrors,
  );
};

export const assertMismatchError = (pkgPath: string, dir: string) => {
  assert.deepEqual(verifyWorkflows(pkgPath, dir), [
    "ci.yml: expected playwright v1.65.2, found v1.65.0",
  ]);
};

export const checkMismatch = () => {
  withFixture(
    "1.65.2",
    {
      "ci.yml": "image: mcr.microsoft.com/playwright:v1.65.0-noble\n",
    },
    assertMismatchError,
  );
};

export const assertMissing = (pkgPath: string, dir: string) => {
  assert.equal(verifyWorkflows(pkgPath, dir).length, 1);
};

export const checkMissing = () => {
  withFixture(
    "1.65.2",
    { "ci.yml": "runs-on: ubuntu-latest\n" },
    assertMissing,
  );
};

export const checkExtraction = () => {
  assert.deepEqual(
    extractImageVersions(
      "image: mcr.microsoft.com/playwright:v1.65.2-noble\nimage: mcr.microsoft.com/playwright:v1.65.2-resolute",
    ),
    ["1.65.2", "1.65.2"],
  );
};

void test(
  "extracts Playwright container versions from workflow text",
  checkExtraction,
);

void test(
  "accepts workflows whose Playwright image matches package.json",
  checkMatching,
);

void test("reports mismatched Playwright image tags", checkMismatch);

void test("fails when no Playwright image tag is present", checkMissing);
